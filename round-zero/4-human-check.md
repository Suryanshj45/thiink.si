# Human check (days 6–7)

Goal: confirm each survivor is solvable by a human in 2 hours. Without this check, setters could "beat AI" with problems nobody can solve.

## Assigning checkers (organizer)

- Give each survivor to **3 checkers**. None of them can be the problem's setter.
- Prefer checkers with a background in the problem's field.
- Spread the load: no one should get more than 3 problems.
- Send only the **statement and answer format**, never the answer or solution.

## Rules for checkers

- **2 hours per problem**, in one sitting, timed by the checker.
- **Allowed:** pen and paper, a calculator, and code you write yourself.
- **Not allowed:** any AI assistant (chatbots, AI code completion), asking other people, or searching for the problem online.
- When the time is up, send the organizer your answer (or "no answer") and your time.
- Don't discuss the problem with anyone until results are published.

This runs on trust. If any checker might be tempted, ask them to screen-record their session.

## Message to checkers (edit, then send)

> Thanks for helping! Here are your problems for the human check. For each one: set a 2-hour timer, use only pen, paper, a calculator and your own code (no AI tools, no searching, no asking others), then send me your final answer and how long it took. "No answer" is a useful result too. Please keep the problems secret until results are out.

## Recording (organizer)

Log every attempt in the private copy of `sheets/human-check.csv`.

A survivor is **validated** if at least 1 of its 3 checkers gets the correct answer (within tolerance) in 2 hours or less. Copy the result into the `validated` column of the private `problems.csv`.
