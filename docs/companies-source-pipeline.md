# Companies question-bank source pipeline (public interview patterns)

Approved by Suryansh 2027-01-02: carefully collect public Reddit interview
patterns and turn them into original thiink questions.

## Guardrails (non-negotiable)
- Public sources only, read-only, rate-limited. No paywall/login bypass,
  no scraping behind authentication, no bulk harvesting, respect robots/ToS.
- Never copy a post's wording, numbers, or solution. Extract only the
  *pattern* (skill tested, constraint shape, failure modes), then write an
  original variant: new scenario, new numbers, new requirements, own
  editorial with verified calculations.
- Record metadata per pattern: source URL, date read, company *claim* as
  stated by poster, evidence type, confidence. A poster tagging a question
  with a company name is not verification the company asks it verbatim —
  label "reported pattern", confidence Medium unless corroborated.
- No leaked/NDA material, no personal data, no usernames in product copy.
- QA gate before publish: independent audit of every calculation, unit,
  boundary semantic (inclusive/exclusive), tie-break and complexity claim;
  fix or drop doubtful items. Trust over count.

## Patterns used in this batch (read 2027-01-02)
1. r/OfferEngineering, "Anthropic system design question: a GPU takes
   100 ms whether you send it 1 prompt or 100. How long do you wait to
   fill the batch?" — poster-tagged Anthropic, unverified verbatim.
   Pattern: dynamic batching deadline, queueing throughput-vs-latency,
   multi-GPU fragmentation, variable output lengths → continuous
   batching, KV cache, scheduling, backpressure, SLO/cost/power.
   https://www.reddit.com/r/OfferEngineering/comments/1yyle2y/anthropic_system_design_question_a_gpu_takes_100/
2. Anthropic coding-screen stateful TaskManager LLD pattern (public post,
   unverified verbatim): stateful simulation, timestamps, quotas,
   assignments, search/ranking, edge boundaries → original LLD variants.

Supporting public technical sources for editorial correctness: Orca
(OSDI 2022, iteration-level scheduling), vLLM/PagedAttention (SOSP 2023,
KV-cache paging), Little's law / queueing basics.
   Exact post: https://www.reddit.com/r/OfferEngineering/comments/1yv2ulv/anthropic_coding_screen_interview_design_a_team/
   (poster-tagged Anthropic, ~5 days old when read 2027-01-02, unverified).
