# thiink.si round zero

One manual week to answer one question: **do problems still exist that every top AI model fails, but a skilled human can solve in 2 hours?** If the answer is no, the "Codeforces of AI" idea dies here, cheaply. No platform code gets written until this passes.

## What gets committed and what doesn't

- **Committed:** these guides and the blank sheets in `sheets/`.
- **Never committed:** anything containing real problems, answers or model outputs. Put it in `round-zero/private/`, which git ignores (see `.gitignore` here). Copy the blank sheets into `private/` before filling them in, or keep them in a private Google Sheet.

Before every push, run `git status` and make sure nothing under `private/` appears.

## Roles

| Role | Who | Does |
|---|---|---|
| Organizer | You | Invites people, collects problems, runs the model gauntlet, assigns human checkers, makes the call |
| Setter | About 10 people (you included) | Writes 3 original problems each |
| Checker | The same people | Tries to solve 3 problems written by others, 2 hours each, without AI |

## Timeline

| Day | What happens | Guide |
|---|---|---|
| 0 | Send invites; share the setter guide and problem template | `1-setter-guide.md`, `2-problem-template.md` |
| 1–4 | Setters write and submit 3 problems each (deadline end of day 4) | `2-problem-template.md` |
| 5 | Organizer runs every problem through the model gauntlet | `3-model-gauntlet.md` |
| 6–7 | Each survivor goes to 3 checkers (not its setter) | `4-human-check.md` |
| 8 | Count the results and decide | `5-decision.md` |

## Decision rule (fixed before starting)

- A problem **survives** if every model fails every try.
- A survivor is **validated** if at least 1 of its 3 human checkers gets the right answer within 2 hours.
- **Go:** 5 or more validated survivors, coming from 3 or more different setters.
- **Rerun once:** 3 or 4 validated survivors. Repeat with setters focused on the fields that produced them.
- **Kill:** 2 or fewer validated survivors.

Don't move these thresholds after seeing the results.

## Tracking sheets

Blank templates in `sheets/` (import into Google Sheets or Excel):

- `problems.csv`: one row per submitted problem.
- `gauntlet.csv`: one row per model attempt.
- `human-check.csv`: one row per human attempt.

## Ground rules

- Use personal accounts and devices only, not anything from your employer. Check your employer's moonlighting and IP policy before results go public.
- Problems are confidential until results are published. Setters keep credit for their problems.
- Turn off "use my data to train models" in every AI app used for testing, or use API access where inputs aren't used for training by default. Check each provider's current data settings.
