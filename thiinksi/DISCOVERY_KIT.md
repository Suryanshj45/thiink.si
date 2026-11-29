# thiink.si — customer discovery kit (draft, nothing sent)

Goal: in ~2 weeks and ~10 conversations, learn where simulation solve time and cost actually go, and which of our open hypotheses (H1-H3) is worth building. We are NOT selling. We are testing whether the problem we assumed is real.

## Hypotheses under test
- **H0 (original thesis):** pressure/linear-solve time dominates and iteration count is reducible 40-70% on production solvers. *Our own data says this is probably false on CPU AMG; discovery should confirm or refute with real cases.*
- **H1 GPU-friendly AMG:** on GPU, classical AMG setup/smoothers are the bottleneck.
- **H2 Setup amortization:** matrix is static across timesteps/similar meshes, so reuse of a learned hierarchy saves real time.
- **H3 Mixed precision:** fp32/fp16 solves would save cost if convergence stayed safe.

## Who to talk to (roles, not names)
1. CFD/CAE leads at automotive/EV thermal and aero teams (in-house OpenFOAM or commercial solver users).
2. Aerospace/turbomachinery simulation leads.
3. Cloud CAE platforms (SimScale/Luminary-type): solver/infrastructure engineers, not sales.
4. HPC admins who see queue time and node-hours by application.
5. OpenFOAM consultancies and the OpenFOAM community (they know GAMG pain first-hand).
Find them via your IIT Patna network, LinkedIn, OpenFOAM forums/workshops. Warm intros beat cold email.

## Interview guide (30 min, ask about the PAST, not the future)
Open: "Walk me through the last large simulation that was slower or more expensive than you wanted."
1. What solver, what case, what mesh size (cells), how many cores/GPUs, wall-clock per run?
2. Where did the time go? Do you profile? Share spent in the pressure (or main elliptic) solve vs assembly vs I/O?
3. Which linear solver/preconditioner and settings (GAMG, PCG+DIC, AMGX, hypre, commercial)? Typical iterations per solve and relTol?
4. Is the matrix the same every timestep (fixed mesh, single phase) or does it change (AMR, moving mesh, VOF, compressible)?
5. CPU or GPU today? Planning to move? What blocks the move?
6. What have you already tried to speed it up? What did it cost (people, licenses, hardware)?
7. Scaling: where does strong scaling stop for you, and why (coarse levels, communication, memory)?
8. If the solve were 2x faster, what changes in dollars or schedule? Who owns that budget?
9. Would you share one anonymized matrix (or just solver log excerpts) so we can benchmark for free? Any data/IP restrictions?
10. Who else should I talk to?
Close: "What should I have asked that I didn't?"
Rules: no pitch for first 25 min; record only with consent; write up within an hour; never promise speedups.

## Outreach email (template — edit before sending; do not send without your review)
Subject: Question about linear-solver time in your CFD runs

Hi <name>,

I'm a mathematics and computing graduate (IIT Patna) working on numerical linear algebra for simulation. I'm trying to understand where time and compute cost go in large CFD/FEA runs, specifically in the pressure solve, and whether anything there is still painful with modern AMG.

I'm not selling anything yet. Could I ask for 30 minutes to hear how your team handles this today? If it's useful, I can share what I've learned from other teams.

Thanks,
<your name>

## Short LinkedIn/DM version
"Hi <name> — I'm researching where time goes in large CFD runs (pressure solve, AMG setup, GPU scaling). Not selling anything. Open to a 30-min chat about how your team handles it?"

## Follow-up after a call
"Thanks for your time. One thing that stuck with me: <specific thing they said>. If you're open to it, I'd happily run a free benchmark on one anonymized matrix or solver log and send back results either way."

## Tracking sheet (columns)
date | org | role | solver+preconditioner | cells | CPU/GPU | p-solve % runtime | iters/solve | setup % | matrix static? | pain (1-5) | budget owner | data shared? | next step | verdict H0/H1/H2/H3

## Decision rules after ~10 calls
- If most say p-solve <30% of runtime and GAMG is "fine": H0 dead. Drop the product; consider consulting or a different problem.
- If GPU migration is common and solver setup/smoothing is the named blocker: pursue H1 (build learned P + Chebyshev smoother on GPU, benchmark vs AMGX/hypre).
- If matrices are static and teams run 1e3-1e5 timesteps: pursue H2 (hierarchy reuse), measured against OpenFOAM GAMG caching.
- If cost (not time) dominates and fp64 is the only constraint: pursue H3.
- Need >=3 independent teams naming the same pain and >=1 willing to share data before writing any C++/CUDA.

## Compliance notes
Do not use or mention employer (Intuit) information, tools, or contacts in this outreach; this is a separate venture. Do not accept confidential data without a signed NDA. Check any employment IP/moonlighting policy before engaging external parties.
