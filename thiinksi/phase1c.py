"""Phase 1c: where does classical AMG-PCG struggle? Unstructured 3D P1-FEM Poisson on Delaunay tets
with boundary-layer clustering, extreme aspect ratio, coefficient jumps (OpenFOAM-pressure-like proxies)."""
import time, sys
import numpy as np, scipy.sparse as sp
from scipy.spatial import Delaunay
import pyamg
from phase1 import pcg

def fem3d(npts, zpow=1.0, stretch=1.0, jump=0.0, seed=0):
    rng = np.random.default_rng(seed)
    P = rng.random((npts, 3))
    P[:, 2] = P[:, 2] ** zpow                      # cluster toward z=0 (boundary layer)
    P[:, 2] *= stretch                              # global z scaling -> aspect ratio
    # add boundary points for a well-defined hull
    g = np.linspace(0, 1, 6); gx, gy, gz = np.meshgrid(g, g, g)
    B = np.c_[gx.ravel(), gy.ravel(), gz.ravel()]
    B[:, 2] = (B[:, 2] ** zpow) * stretch
    isb = (np.isclose(B[:, 0], 0) | np.isclose(B[:, 0], 1) | np.isclose(B[:, 1], 0) | np.isclose(B[:, 1], 1)
           | np.isclose(B[:, 2], 0) | np.isclose(B[:, 2], stretch))
    B = B[isb]
    X = np.vstack([P, B]); n = len(X)
    boundary = np.zeros(n, bool); boundary[npts:] = True
    tets = Delaunay(X).simplices
    p = X[tets]                                     # (m,4,3)
    E = p[:, 1:, :] - p[:, :1, :]                   # (m,3,3)
    vol = np.abs(np.linalg.det(E)) / 6.0
    keep = vol > 1e-14 * vol.max()
    tets, E, vol = tets[keep], E[keep], vol[keep]
    Einv = np.linalg.inv(E)                         # grads of barycentric 1..3 = rows of Einv^T
    G = np.concatenate([-Einv.sum(1, keepdims=True).transpose(0, 2, 1)[:, :, :].reshape(-1, 1, 3) * 0, ], 0) if False else None
    g123 = Einv.transpose(0, 2, 1)                  # (m,3,3): row k = grad of lambda_{k+1}
    g0 = -g123.sum(1, keepdims=True)
    Gr = np.concatenate([g0, g123], 1)              # (m,4,3)
    coef = np.ones(len(vol))
    if jump > 0: coef = 10.0 ** (jump * (rng.random(len(vol)) - 0.5) * 2)
    Ke = np.einsum('mik,mjk->mij', Gr, Gr) * (vol * coef)[:, None, None]
    I = np.repeat(tets, 4, axis=1).ravel(); J = np.tile(tets, (1, 4)).ravel()
    K = sp.coo_matrix((Ke.ravel(), (I, J)), shape=(n, n)).tocsr()
    free = ~boundary
    A = K[free][:, free].tocsr()
    return A, int(len(vol)), float(vol.max() / vol.min())

def run(name, A, extra=""):
    n = A.shape[0]; b = np.random.default_rng(3).standard_normal(n)
    d = A.diagonal(); neg = (A - sp.diags(d)).data.max() > 0
    print(f"\n{name}  n={n} nnz={A.nnz} nnz/row={A.nnz/n:.1f} positive-offdiag={neg} {extra}", flush=True)
    t = time.perf_counter(); _, it = pcg(A, b, lambda r: r / d, maxit=3000); tj = time.perf_counter() - t
    print(f"  Jacobi-PCG        iters={it:5d}  solve={tj:7.2f}s", flush=True)
    for label, kw in (("SA(GS) V", {}), ("SA(GS) V theta=.08", dict(strength=("symmetric", {"theta": 0.08})))):
        t0 = time.perf_counter(); ml = pyamg.smoothed_aggregation_solver(A, **kw); su = time.perf_counter() - t0
        M = ml.aspreconditioner(cycle="V")
        t = time.perf_counter(); _, it = pcg(A, b, M, maxit=500); so = time.perf_counter() - t
        print(f"  pyamg {label:19s} iters={it:4d} setup={su:6.2f}s solve={so:6.2f}s total={su+so:6.2f}s  levels={len(ml.levels)} opcx={ml.operator_complexity():.2f}", flush=True)

if __name__ == "__main__":
    N = int(sys.argv[1]) if len(sys.argv) > 1 else 12000
    for nm, kw in [("uniform", dict()),
                   ("BL cluster z^3", dict(zpow=3.0)),
                   ("BL z^3 + flat stretch 1e-2", dict(zpow=3.0, stretch=1e-2)),
                   ("BL z^3 + stretch 1e-3", dict(zpow=3.0, stretch=1e-3)),
                   ("BL z^3 stretch 1e-2 + jump 1e3", dict(zpow=3.0, stretch=1e-2, jump=1.5))]:
        A, m, q = fem3d(N, **kw)
        run(nm, A, f"tets={m} vol-ratio={q:.1e}")
