# Model gauntlet (organizer, day 5)

Goal: give the models every fair chance. A problem should survive only if it really beats them.

## Setup

- [ ] Pick **at least 3 top models from at least 3 different companies**, each in its strongest reasoning mode.
- [ ] Turn on code execution or tool use wherever it's offered.
- [ ] Turn off training data sharing in every app, or use API access where inputs aren't used for training by default.
- [ ] Write down each model's exact name, version and mode. Results are only meaningful with the date and version.
- [ ] Before starting, copy `sheets/gauntlet.csv` into `round-zero/private/`.

## Per problem

For each problem and each model, do **3 tries**:

1. Open a **fresh chat** for every try, so the model has no memory of earlier attempts.
2. Paste the standard prompt below with the exact statement. No hints, no follow-ups, no "are you sure?".
3. Record the model's final answer, whether it matches the reference, and roughly how long it took.

Standard prompt:

```text
Solve the following problem. Work carefully. You may use any tools available to you.
On the last line, give only the final answer in the form:
ANSWER: <your answer>

Problem:
<paste the exact statement>
```

## Judging model answers

- Compare against the reference answer and its tolerance.
- **When in doubt, count it as correct for the model.** If the value is right but the format is off (for example `0.5` when `1/2` was asked), it's correct. Being generous to models keeps the survivors honest.
- If a model shows the statement is ambiguous or the reference answer is wrong, mark the problem **invalid** and tell the setter. Invalid problems don't count as survivors.

## Outcome per problem

- **Survivor:** 0 correct out of all tries (for example 0/9 with 3 models × 3 tries).
- **Near miss:** exactly 1 correct try. Note these; they show which fields are close.
- **Solved:** 2 or more correct tries.

Copy each problem's outcome into the `gauntlet_outcome` column of the private `problems.csv`.

## Rough effort and cost

About 30 problems × 3 models × 3 tries is roughly 270 attempts. With paid chat subscriptions, plan on a full day. Through APIs, reasoning-mode costs vary widely by model and problem length, so check current pricing first and set a spending cap.
