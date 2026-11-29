"""Phase 1: learned SPD sparse-IC preconditioner vs Jacobi / IC(0) / AMG-PCG.
Metric: PCG iterations to rel. residual 1e-6, plus wall-clock (setup + solve)."""
import time, sys
import numpy as np, scipy.sparse as sp, scipy.sparse.linalg as spla
import scipy.linalg as sla
import torch, torch.nn as nn
import pyamg

torch.manual_seed(0); np.random.seed(0)

# ---------- problems ----------
def diffusion2d(n, eps=1.0, theta=0.0, jump=0.0, rng=None):
    """-div(K grad u), K = R diag(1,eps) R^T * coef(x), 5-pt-ish FV via harmonic mean (SPD, Dirichlet)."""
    c, s = np.cos(theta), np.sin(theta)
    kxx = c*c + eps*s*s; kyy = s*s + eps*c*c
    coef = np.ones((n, n))
    if jump > 0:
        rng = rng or np.random.default_rng(0)
        coef = 10.0 ** (jump * (rng.random((n // 4 + 1, n // 4 + 1)) - 0.5) * 2)
        coef = np.kron(coef, np.ones((4, 4)))[:n, :n]
    idx = lambda i, j: i * n + j
    rows, cols, vals = [], [], []
    diag = np.zeros(n * n)
    for i in range(n):
        for j in range(n):
            for di, dj, k in ((1, 0, kxx), (0, 1, kyy)):
                ii, jj = i + di, j + dj
                if ii < n and jj < n:
                    w = 2 * coef[i, j] * coef[ii, jj] / (coef[i, j] + coef[ii, jj]) * k
                    a, b = idx(i, j), idx(ii, jj)
                    rows += [a, b]; cols += [b, a]; vals += [-w, -w]
                    diag[a] += w; diag[b] += w
            # Dirichlet boundary contribution
            for (cond, k) in ((i == 0, kxx), (i == n - 1, kxx), (j == 0, kyy), (j == n - 1, kyy)):
                if cond: diag[idx(i, j)] += coef[i, j] * k
    A = sp.coo_matrix((vals, (rows, cols)), shape=(n * n, n * n)) + sp.diags(diag)
    return A.tocsr()

# ---------- baselines ----------
def pcg(A, b, Minv, tol=1e-6, maxit=3000):
    x = np.zeros_like(b); r = b - A @ x; z = Minv(r); p = z.copy()
    rz = r @ z; nb = np.linalg.norm(b); it = 0
    while np.linalg.norm(r) > tol * nb and it < maxit:
        Ap = A @ p; al = rz / (p @ Ap)
        x += al * p; r -= al * Ap; z = Minv(r)
        rz2 = r @ z; p = z + (rz2 / rz) * p; rz = rz2; it += 1
    return x, it

def ic0(A):
    """IC(0) with diagonal shift fallback. Pure python on CSR lower pattern."""
    n = A.shape[0]
    for shift in (0.0, 1e-3, 1e-2, 1e-1, 1.0):
        d = A.diagonal()
        As = (A + sp.diags(shift * d)).tocsr()
        Lp = sp.tril(As).tocsr(); Lp.sort_indices()
        ip, ix, dat = Lp.indptr, Lp.indices, Lp.data.copy()
        rowmap = [dict(zip(ix[ip[i]:ip[i+1]], range(ip[i], ip[i+1]))) for i in range(n)]
        ok = True
        for i in range(n):
            for p in range(ip[i], ip[i+1]):
                j = ix[p]
                s = dat[p]
                rj = rowmap[j]
                for q in range(ip[i], p):
                    k = ix[q]
                    if k in rj: s -= dat[q] * dat[rj[k]]
                if j == i:
                    if s <= 1e-14: ok = False; break
                    dat[p] = np.sqrt(s)
                else:
                    dat[p] = s / dat[ip[j+1]-1]
            if not ok: break
        if ok: return sp.csr_matrix((dat, ix, ip), shape=(n, n))
    raise RuntimeError("IC0 failed")

def tri_apply(L):
    Lc = L.tocsr(); LT = L.T.tocsr()
    def f(r):
        y = spla.spsolve_triangular(Lc, r, lower=True)
        return spla.spsolve_triangular(LT, y, lower=False)
    return f

# ---------- learned SPD IC ----------
class LearnedIC(nn.Module):
    def __init__(self, h=32):
        super().__init__()
        self.node = nn.Sequential(nn.Linear(4, h), nn.GELU(), nn.Linear(h, h), nn.GELU())
        self.edge = nn.Sequential(nn.Linear(1 + 2 * h, h), nn.GELU(), nn.Linear(h, 1))
        self.dg = nn.Sequential(nn.Linear(h, h), nn.GELU(), nn.Linear(h, 1))

    def forward(self, g):
        """g: dict with Ahat offdiag edges (i>j) tensors. Returns dense-free L-hat values (edge vals, diag vals)."""
        nf = self.node(g["nfeat"])
        ei, ej, a = g["ei"], g["ej"], g["a"]            # lower edges i>j, Ahat_ij
        hij = torch.cat([a[:, None], nf[ei], nf[ej]], 1)
        # IC-like skip: L_ij ~ Ahat_ij * (1+delta) so init is sane; sign preserved-ish, free scale
        off = a * (1.0 + torch.tanh(self.edge(hij)[:, 0]))
        dg = nn.functional.softplus(self.dg(nf)[:, 0] + 0.5413) + 1e-2   # strictly >0 => M SPD for any theta
        return off, dg

def prep(A):
    A = A.tocsr(); d = A.diagonal(); s = 1 / np.sqrt(d)
    Ah = sp.diags(s) @ A @ sp.diags(s)
    Lo = sp.tril(Ah, k=-1).tocoo()
    absrow = np.asarray(abs(Ah).sum(1)).ravel() - 1
    offs = Ah - sp.eye(Ah.shape[0])
    mn = np.asarray(offs.min(1).todense()).ravel(); mx = np.asarray(offs.max(1).todense()).ravel()
    nfeat = np.stack([np.ones_like(d), absrow, mn, mx], 1)
    g = dict(nfeat=torch.tensor(nfeat, dtype=torch.float32),
             ei=torch.tensor(Lo.row, dtype=torch.long), ej=torch.tensor(Lo.col, dtype=torch.long),
             a=torch.tensor(Lo.data, dtype=torch.float32))
    return g, Ah, s

def build_L(g, off, dg, n):
    L = torch.zeros(n, n)
    L = L.index_put((g["ei"], g["ej"]), off)
    L = L + torch.diag(dg)
    return L

def loss_fn(model, g, Ah_t, nz=8):
    n = Ah_t.shape[0]
    off, dg = model(g); L = build_L(g, off, dg, n)
    z = torch.randint(0, 2, (n, nz)).float() * 2 - 1
    y = torch.linalg.solve_triangular(L, Ah_t @ z, upper=False)
    w = torch.linalg.solve_triangular(L.T, y, upper=True)
    return ((w - z) ** 2).sum(0).mean() / n

def make_train_set(n, rng):
    out = []
    for _ in range(12):
        eps = 10 ** rng.uniform(-3, 0); th = rng.uniform(0, np.pi / 2); jump = rng.choice([0, 0, 1.0, 2.0])
        A = diffusion2d(n, eps, th, jump, rng); g, Ah, s = prep(A)
        out.append((g, torch.tensor(Ah.toarray(), dtype=torch.float32)))
    return out

def train(n=24, steps=400, lr=3e-3):
    rng = np.random.default_rng(1); data = make_train_set(n, rng)
    model = LearnedIC(); opt = torch.optim.Adam(model.parameters(), lr=lr)
    for t in range(steps):
        g, Ah_t = data[t % len(data)]
        opt.zero_grad(); l = loss_fn(model, g, Ah_t); l.backward()
        nn.utils.clip_grad_norm_(model.parameters(), 1.0); opt.step()
        if t % 50 == 0: print(f"  train step {t:4d} loss {l.item():.4f}", flush=True)
    return model

def learned_precond(model, A):
    t0 = time.perf_counter()
    g, Ah, s = prep(A); n = A.shape[0]
    with torch.no_grad():
        off, dg = model(g)
    Lh = sp.csr_matrix((np.concatenate([off.numpy(), dg.numpy()]).astype(np.float64),
                        (np.concatenate([g["ei"].numpy(), np.arange(n)]), np.concatenate([g["ej"].numpy(), np.arange(n)]))), shape=(n, n))
    f = tri_apply(Lh); S = s
    Minv = lambda r: S * f(S * r)           # A^-1 ~ D^-1/2 (L L^T)^-1 D^-1/2
    return Minv, time.perf_counter() - t0

# ---------- bench ----------
def bench(name, A):
    n = A.shape[0]; b = np.random.default_rng(3).standard_normal(n)
    res = {}
    d = A.diagonal()
    t = time.perf_counter(); _, it = pcg(A, b, lambda r: r / d); res["Jacobi"] = (it, 0.0, time.perf_counter() - t)
    t0 = time.perf_counter(); L = ic0(A); f = tri_apply(L); su = time.perf_counter() - t0
    t = time.perf_counter(); _, it = pcg(A, b, f); res["IC0"] = (it, su, time.perf_counter() - t)
    t0 = time.perf_counter(); ml = pyamg.smoothed_aggregation_solver(A); su = time.perf_counter() - t0
    M = ml.aspreconditioner(cycle="V")
    t = time.perf_counter(); _, it = pcg(A, b, M); res["AMG-SA"] = (it, su, time.perf_counter() - t)
    Mi, su = learned_precond(MODEL, A)
    t = time.perf_counter(); _, it = pcg(A, b, Mi); res["Learned-IC"] = (it, su, time.perf_counter() - t)
    print(f"\n{name}  n={n}")
    print(f"  {'method':11s} {'iters':>6s} {'setup_s':>8s} {'solve_s':>8s}")
    for k, (it, su, so) in res.items(): print(f"  {k:11s} {it:6d} {su:8.3f} {so:8.3f}")
    return res

if __name__ == "__main__":
    print("training learned IC (SPD by construction)...")
    MODEL = train(steps=int(sys.argv[1]) if len(sys.argv) > 1 else 400)
    rng = np.random.default_rng(7)
    cases = [("iso 32x32", diffusion2d(32, 1.0)),
             ("aniso eps=1e-2 th=0.3 32x32 (in-dist)", diffusion2d(32, 1e-2, 0.3)),
             ("aniso eps=1e-3 th=0.8 48x48 (larger grid)", diffusion2d(48, 1e-3, 0.8)),
             ("jump 1e4 aniso 1e-2 48x48", diffusion2d(48, 1e-2, 0.5, 2.0, rng))]
    for nm, A in cases: bench(nm, A)
