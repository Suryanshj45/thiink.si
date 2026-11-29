"""Phase 1b: learned two-level AMG preconditioner, SPD by construction.
Structure fixed (pyamg strength + aggregation). Learned: per-node prolongation-smoothing omega_i,
per-node Jacobi smoother weight s_i. Symmetric V(1,1) cycle with Galerkin coarse op:
  B = S + (I-SA) P Ac^-1 P^T (I-AS) + ... (SPD when I-SA is energy contraction: s_i <= 1/g, g >= rho(A_hat) via Gershgorin).
"""
import time, sys
import numpy as np, scipy.sparse as sp
import torch, torch.nn as nn
import pyamg
from pyamg.aggregation.aggregate import standard_aggregation
from pyamg.strength import symmetric_strength_of_connection
from phase1 import diffusion2d, pcg

torch.manual_seed(0); np.random.seed(0)

def prep(A):
    A = A.tocsr(); d = A.diagonal(); s = 1 / np.sqrt(d)
    Ah = (sp.diags(s) @ A @ sp.diags(s)).tocsr()
    C = symmetric_strength_of_connection(Ah, theta=0.25)
    Agg = standard_aggregation(C)[0].tocsr()
    n = A.shape[0]
    off = Ah - sp.eye(n)
    nf = np.stack([np.asarray(abs(off).sum(1)).ravel(),
                   np.asarray(off.min(1).todense()).ravel(),
                   np.asarray(off.max(1).todense()).ravel(),
                   np.asarray(Agg @ np.ones(Agg.shape[1]) ).ravel() * 0 + np.asarray((Agg @ Agg.T).sum(1)).ravel() / 8.0], 1)
    g = float(np.asarray(abs(Ah).sum(1)).max())              # Gershgorin >= rho(Ah)
    nbr = sp.diags(1 / np.maximum(np.asarray(abs(off).sum(1)).ravel(), 1e-12)) @ abs(off)
    return dict(Ah=Ah, Agg=Agg, nf=torch.tensor(nf, dtype=torch.float32), g=g, s=s, nbr=nbr.tocsr())

class Net(nn.Module):
    def __init__(self, h=32):
        super().__init__()
        self.enc = nn.Sequential(nn.Linear(4, h), nn.GELU(), nn.Linear(h, h), nn.GELU())
        self.mix = nn.Sequential(nn.Linear(2 * h, h), nn.GELU())
        self.om = nn.Linear(h, 1); self.sm = nn.Linear(h, 1)
        with torch.no_grad():   # init near classic SA: omega=4/3/rho~0.67, s~0.7/g
            self.om.bias.fill_(0.0); self.sm.bias.fill_(1.0)

    def forward(self, d):
        nf = d["nf"]; h = self.enc(nf)
        hn = torch.sparse.mm(d["nbr_t"], h)
        h = self.mix(torch.cat([h, hn], 1))
        omega = 2.0 * torch.sigmoid(self.om(h)[:, 0]) / d["g"]            # (0, 2/g)
        sw = torch.sigmoid(self.sm(h)[:, 0]) / d["g"]                      # (0, 1/g]  => SPD guaranteed
        return omega, sw

def to_t(d):
    C = d["nbr"].tocoo()
    d["nbr_t"] = torch.sparse_coo_tensor(np.vstack([C.row, C.col]), C.data.astype(np.float32), C.shape).coalesce()
    d["Ah_t"] = torch.tensor(d["Ah"].toarray(), dtype=torch.float32)
    d["T_t"] = torch.tensor(d["Agg"].toarray(), dtype=torch.float32)
    return d

def B_apply_dense(d, omega, sw, R):
    """R: n x k residual columns. Returns B R (symmetric V(1,1))."""
    A, T = d["Ah_t"], d["T_t"]
    P = T - omega[:, None] * (A @ T)
    Ac = P.T @ A @ P
    S = sw[:, None]
    x = S * R
    r1 = R - A @ x
    x = x + P @ torch.linalg.solve(Ac, P.T @ r1)
    r2 = R - A @ x
    return x + S * r2

def loss_fn(model, d, nz=8):
    omega, sw = model(d); A = d["Ah_t"]; n = A.shape[0]
    z = torch.randint(0, 2, (n, nz)).float() * 2 - 1
    zs = z.clone()
    for _ in range(8): zs = zs - 0.6 / d["g"] * (A @ zs)       # smooth modes: where AMG coarse grid must work
    zs = zs / zs.norm(dim=0, keepdim=True) * (n ** 0.5)
    Z = torch.cat([z, zs], 1)
    E = Z - B_apply_dense(d, omega, sw, A @ Z)
    return (E ** 2).sum(0).mean() / n

def make_set(n, rng, k=14):
    out = []
    for _ in range(k):
        eps = 10 ** rng.uniform(-3, 0); th = rng.uniform(0, np.pi / 2); jump = rng.choice([0, 0, 1.0, 2.0])
        out.append(to_t(prep(diffusion2d(n, eps, th, jump, rng))))
    return out

def train(steps=500, n=24, lr=3e-3):
    rng = np.random.default_rng(1); data = make_set(n, rng)
    m = Net(); opt = torch.optim.Adam(m.parameters(), lr=lr)
    for t in range(steps):
        d = data[t % len(data)]
        opt.zero_grad(); l = loss_fn(m, d); l.backward()
        nn.utils.clip_grad_norm_(m.parameters(), 1.0); opt.step()
        if t % 100 == 0: print(f"  step {t:4d} loss {l.item():.4f}", flush=True)
    return m

def scipy_B(d, omega, sw):
    """sparse setup + apply (numpy)."""
    Ah, Agg = d["Ah"], d["Agg"]; n = Ah.shape[0]
    P = (Agg - sp.diags(omega) @ (Ah @ Agg)).tocsr()
    Ac = (P.T @ Ah @ P).tocsc()
    lu = sp.linalg.splu(Ac)
    S = sw; s = d["s"]
    def B(r):
        x = S * r
        r1 = r - Ah @ x
        x = x + P @ lu.solve(P.T @ r1)
        r2 = r - Ah @ x
        return x + S * r2
    return lambda r: s * B(s * r)          # unscale: A^-1 ~ D^-1/2 B D^-1/2

import scipy.sparse.linalg
sp.linalg = scipy.sparse.linalg

def bench(name, A, model):
    n = A.shape[0]; b = np.random.default_rng(3).standard_normal(n); res = {}
    d_ = A.diagonal()
    t = time.perf_counter(); _, it = pcg(A, b, lambda r: r / d_); res["Jacobi"] = (it, 0, time.perf_counter() - t)
    t0 = time.perf_counter(); dd = prep(A); rho = pyamg.util.linalg.approximate_spectral_radius(dd["Ah"])
    om0 = np.full(n, (4 / 3) / rho); sw0 = np.full(n, 1.0 / rho)
    Bf = scipy_B(dd, om0, sw0); su = time.perf_counter() - t0
    t = time.perf_counter(); _, it = pcg(A, b, Bf); res["SA-2lvl fixed"] = (it, su, time.perf_counter() - t)
    t0 = time.perf_counter(); dd = prep(A); to_t(dd)
    with torch.no_grad(): om, sw = model(dd)
    Bl = scipy_B(dd, om.numpy().astype(float), sw.numpy().astype(float)); su = time.perf_counter() - t0
    t = time.perf_counter(); _, it = pcg(A, b, Bl); res["Learned-2lvl"] = (it, su, time.perf_counter() - t)
    t0 = time.perf_counter(); ml = pyamg.smoothed_aggregation_solver(A); su = time.perf_counter() - t0
    M = ml.aspreconditioner(cycle="V")
    t = time.perf_counter(); _, it = pcg(A, b, M); res["pyamg SA multilvl"] = (it, su, time.perf_counter() - t)
    print(f"\n{name}  n={n}")
    print(f"  {'method':19s} {'iters':>6s} {'setup_s':>8s} {'solve_s':>8s}")
    for k, (it, su, so) in res.items(): print(f"  {k:19s} {it:6d} {su:8.3f} {so:8.3f}")

if __name__ == "__main__":
    print("training learned 2-level AMG...")
    model = train(int(sys.argv[1]) if len(sys.argv) > 1 else 500)
    rng = np.random.default_rng(7)
    for nm, A in [("iso 32x32", diffusion2d(32, 1.0)),
                  ("aniso 1e-2 th=0.3 32x32", diffusion2d(32, 1e-2, 0.3)),
                  ("aniso 1e-3 th=0.8 48x48 (unseen size)", diffusion2d(48, 1e-3, 0.8)),
                  ("jump 1e4 aniso 1e-2 48x48", diffusion2d(48, 1e-2, 0.5, 2.0, rng))]:
        bench(nm, A, model)
