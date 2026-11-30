# Setter guide

## Invite message (edit, then send)

> Hey! I'm testing an idea for thiink.si: a weekly contest where humans try to beat AI.
>
> This week I need about 10 people to each write **3 original problems that the best AI models get wrong but a smart human can solve in under 2 hours**. Any field works (math, physics, code, puzzles, engineering, finance) as long as the answer can be checked exactly.
>
> It takes a few hours across 4 days, then 2 hours to try solving other people's problems. You get credit by name if your problem makes it. Problems stay secret until results are out.
>
> In? I'll send the guide and template.

## What counts as a good problem

A problem scores only if **every model fails it** and **at least one human solves it** in 2 hours. Both halves matter: a problem nobody can solve is as useless as one AI solves instantly.

**Hard requirements**
- **Original.** Not copied or lightly reworded from a book, contest, paper or website. Models have likely seen anything that's online.
- **One exact answer:** an integer, exact fraction, closed-form expression, a number with a stated tolerance (for example "to 4 significant figures"), or the exact output of a short program.
- **Self-contained.** Everything needed is in the statement. No internet lookups, private data or images.
- **Unambiguous.** Two careful people reading it must agree on what's being asked. Winning through ambiguity doesn't count.
- **Human-solvable in 2 hours** with pen, paper, a calculator, and code written without AI help.

**Ideas that may trip models up (untested; finding out is the point of round zero)**
- A problem that *looks* like a famous one but has a small twist that changes the answer. Models tend to answer the famous version.
- Long chains of careful steps where one slip ruins the answer: precise counting, bookkeeping, or simulating a process by hand.
- New definitions or rules you invent in the statement, so there's no memorized pattern to fall back on.
- Spatial or geometric reasoning described in words.
- Niche technical knowledge with a computable answer: numerical methods, circuit behavior, a specific algorithm's exact output.

**Doesn't count**
- Trivia, opinions, or questions about recent events.
- Trick wording, puns, or questions whose "right answer" depends on interpretation.
- Problems that need hours of computation, which humans can't finish in time.
- Anything harmful or unsafe.

## Testing while you write

Try your draft on one or two AI models while writing it, and keep improving it until they fail. The organizer runs the official test on day 5 with more models and more tries, so passing your own test doesn't guarantee survival.

Turn off training data sharing in any AI app you use, so your problem doesn't end up in a future model.

## Submitting

Fill in `2-problem-template.md` once per problem and send it **privately** to the organizer (direct message, private form, or a shared private folder). Don't post it anywhere. Deadline: end of day 4.
