import { readFileSync } from "node:fs";

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
let failed = false;
const must = (name, text, needles) => {
  for (const n of needles) {
    if (!text.includes(n)) { console.error(`FAIL ${name}: missing ${n}`); failed = true; }
  }
};
const mustNot = (name, text, needles) => {
  for (const n of needles) {
    if (text.includes(n)) { console.error(`FAIL ${name}: stale ${n}`); failed = true; }
  }
};

// 1. Timeline: no round inherits Round 1's registration date; phases map.
const timeline = read("src/components/arena/RoundTimeline.tsx");
mustNot("timeline", timeline, ["7 January 2027"]);
must("timeline", timeline, ["checking", "finished", "Problems and checks"]);
mustNot("timeline", timeline, ["AI baseline"]);
mustNot("round view draft note", read("src/app/round/RoundView.tsx"), ["Registration opens 7 January"]);

// 2. Onboarding: no retired Round Zero / setter copy.
mustNot("onboarding", read("src/app/onboarding/OnboardingForm.tsx"), ["Round Zero", "setters writing"]);

// 3. Privacy discloses source capture + session storage, no setter-era text.
const privacy = read("src/app/privacy/page.tsx");
must("privacy", privacy, ["thiink:source", "local storage", "decision log"]);
mustNot("privacy", privacy, ["gauntlet"]);

// 4. Manifesto: training-ground framing, no AI benchmarking (2027-01-02).
const manifesto = read("src/app/manifesto/page.tsx");
must("manifesto", manifesto, ["Foundations of Judgment", "training ground"]);
mustNot("manifesto", manifesto, ["6257", "AI baseline", "Break the AI"]);

// 5. Reveal never leaves content invisible-but-tabbable.
must("reveal", read("src/components/Reveal.tsx"), ["focusin", "beforeprint"]);

// 6. Waitlist never claims confirmed success from an opaque response.
const waitlist = read("src/components/WaitlistForm.tsx");
mustNot("waitlist", waitlist, ["You're in"]);
must("waitlist", waitlist, ["Request sent"]);

// 7. Daily rotation + clock date honesty.
must("daily", read("src/components/DailyPuzzle.tsx"), ["rotating set", "aria-disabled"]);
must("clock", read("src/content/clock.ts"), ["formatClockUpdated"]);

// 8/9. Solve room: mobile dock, 16px answer input, keyboard guard.
must("solve room", read("src/app/round/solve/SolveRoom.tsx"), ["text-[16px]"]);
must("workspace keyboard", read("src/components/arena/ContestWorkspace.tsx"), ["metaKey", "closest"]);

// 10. Image dialog: visible close, focus handling.
must("problem image", read("src/components/arena/ProblemImage.tsx"), ["Close"]);

// 11. Auth callback cannot hang on a rejected promise; session retry exists.
must("callback", read("src/app/auth/callback/CallbackHandler.tsx"), ["catch", "setRetry"]);
must("arena nav retry", read("src/components/arena/ArenaNav.tsx"), ["Retry"]);

// 12. Per-page canonicals; robots keeps private surfaces out.
must("arena canonical", read("src/app/arena/page.tsx"), ["canonical:"]);
must("manifesto canonical", manifesto, ["canonical:"]);
must("robots", read("src/app/robots.ts"), ["/admin/", "/auth/", "/check/"]);

if (failed) process.exit(1);
console.log("component audit checks pass");
