# thiink.si — co-founder decisions (v0)

## Honest read of the thesis
1. **Baseline that matters is GAMG-PCG, not Jacobi/IC.** OpenFOAM pressure solve in production = GAMG (or GAMG-preconditioned CG). Beating Jacobi/IC0 proves nothing commercially. Phase 1 reports pyamg SA-AMG-PCG as the bar.
2. **Metric = total wall-clock (setup + iters), at fixed relTol.** Iteration count alone is the "wall-clock paradox" trap. Harness logs both.
3. **Our structural edge: pressure matrix on a fixed mesh is static across timesteps** (single-phase, no AMR/moving mesh). Train/tune once per mesh (or mesh family), amortize over 1e3–1e5 solves. Setup cost cheap relative to payoff. Moving-mesh / VOF / AMR cases are out of wedge scope (matrix changes → retraining or amortization breaks).
4. **SPD by construction:** M = L L^T, L_ii = softplus(.) + eps. Guarantee holds for any network output. Non-negotiable; this is the differentiator vs academic work.
5. **Kill criterion for Phase 1:** learned M must beat IC(0) CG iterations by >=2x on held-out anisotropic problems AND be within 1.5x of AMG-PCG iters at far lower per-iteration cost (triangular-solve apply vs V-cycle). If not, pivot to learning AMG components (P, smoother) on top of pyamg SA.

## Decisions made (my calls, reversible)
- Phase 1 problems: generated 2D/3D anisotropic + jump-coefficient diffusion (offline, no network). SuiteSparse SPD subset added once downloadable.
- Learned family v1: sparse IC with pattern = tril(A) (IC(0) pattern), edge/node features on diagonal-scaled A_hat, 1-hop message passing, MLP. Dense triangular solves in training (n<=~2.5k) — fine for proof, replaced by cuSPARSE/level-scheduled solves in Phase 2.
- Loss: Hutchinson estimate of E||(M^-1 A - I) z||^2, z Rademacher (as specified).
- Stack: PyTorch (CPU/MPS here), pyamg, scipy. C++/CUDA only after kill criterion passes.
- GTM: open-source OpenFOAM plugin = credibility + distribution; paid = trained per-mesh preconditioners / cloud CAE (SimScale-type) integration. First design partner target: cloud CAE platform with matrix logs.

## Phase 1a result (2026-11-04, n<=2.3k 2D, 400 train steps, CPU)
| case | Jacobi | IC0 | Learned-IC | AMG-SA |
|---|---|---|---|---|
| iso 32^2 | 85 | 29 | 29 | 5 |
| aniso 1e-2, 32^2 | 119 | 26 | 26 | 8 |
| aniso 1e-3, 48^2 (unseen size) | 140 | 42 | 41 | 6 |
| jump 1e4 + aniso, 48^2 | 412 | 115 | 130 | 18 |
Verdict: SPD guarantee holds, generalizes to unseen size, but learned-IC only MATCHES IC0 (collapsed to it). Kill criterion (>=2x vs IC0) NOT met. AMG-SA is 5-20x fewer iters.
Next: (a) widen IC pattern (IC(k)/threshold fill) so net has headroom IC0 lacks; (b) learn AMG pieces (aggregation weights/smoother) on pyamg SA — the real bar; (c) 3D + SuiteSparse.

## Phase 1b result: learned two-level AMG (per-node prolongation-smoothing omega + Jacobi smoother weights, SPD by construction)
| case | Jacobi | SA-2lvl fixed | Learned-2lvl | pyamg SA multilevel |
|---|---|---|---|---|
| iso 32^2 | 85 | 11 | 11 | 5 |
| aniso 1e-2, 32^2 | 119 | 10 | 9 | 8 |
| aniso 1e-3, 48^2 (unseen) | 140 | 15 | 14 | 6 |
| jump 1e4 + aniso, 48^2 | 412 | 23 | 24 | 18 |
Verdict: learned ~= fixed classic SA (+-1 iter). Second negative result. Reasons: (1) my test set is structured 2D diffusion, which classical SA already handles near-optimally; (2) learning 2 scalar knobs per node on a FIXED hierarchy has no headroom; (3) pyamg multilevel+Gauss-Seidel still wins. Headroom, if any, is where strength-based aggregation FAILS: unstructured 3D, high-aspect-ratio boundary-layer cells (OpenFOAM motorBike), strongly varying anisotropy.
Decision: stop tuning on easy synthetic problems. Phase 1c = find the regime where pyamg-SA-PCG needs >50 iters or is setup-dominated (SuiteSparse SPD set, then real OpenFOAM pressure matrices). If no regime found, the product thesis is falsified for CPU AMG and must pivot (GPU setup cost / per-mesh amortization / cloud-CAE ops).

## Phase 1c result: hard unstructured 3D (Delaunay P1-FEM, n=12k, positive off-diagonals, tet volume ratio up to 1e10)
SuiteSparse download blocked (sparse.tamu.edu 301 -> plain-http mirror, 403); did NOT bypass TLS/headers. Used generated meshes instead.
| case | Jacobi-PCG it | pyamg SA-PCG it | total s |
|---|---|---|---|
| uniform | 119 | 15 | 0.10 |
| BL cluster z^3 | 153 | 20 | 0.13 |
| BL + stretch 1e-2 | 79 | 18 | 0.37 |
| BL + stretch 1e-3 | 72 | 19 | 0.16 |
| BL + stretch 1e-2 + jump 1e3 | 186 | 39 | 0.26 |
Verdict: even on nasty unstructured 3D, off-the-shelf AMG-PCG converges in 10-40 iterations, whole solve <1 s at n=12k. Iteration-count reduction is NOT where the money is on CPU. Caveat: n=12k is tiny; real cases are 1e7-1e9 where Krylov+AMG cost is dominated by setup, memory bandwidth, MPI coarse-level scaling and GPU-unfriendly smoothers (Gauss-Seidel) — none of which this harness measures.

## Co-founder decision after 3 experiments
1. Thesis as written ("learned preconditioner cuts pressure-solve time 40-70% vs production solver") is UNSUPPORTED by evidence so far and likely false for CPU GAMG. Do not write C++/CUDA yet.
2. Move Phase 4 (customer discovery) to FIRST. One week, 10 conversations with CFD/CAE leads. Questions: share of runtime in p-solve; GAMG iters + setup share per timestep; CPU vs GPU; mesh sizes; whether matrix is static across timesteps; what they'd pay to cut it.
3. Candidate pivots that the data does leave open (hypotheses, untested): (a) GPU-friendly AMG: learned P + polynomial/Chebyshev smoother replacing Gauss-Seidel, where classical AMG setup/smoothing is the bottleneck; (b) setup amortization on static-matrix cases (reuse/transfer a learned hierarchy across timesteps and across similar meshes); (c) mixed-precision / fp32 stability. Pick by customer answers, not by taste.
4. Keep as asset: SPD-by-construction learned-operator machinery (phase1.py/phase1b.py) — correct, but no demonstrated advantage yet.
