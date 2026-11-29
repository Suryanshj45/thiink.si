export type Letter = {
  id: string;
  body: string;
  signature: string;
  createdAt?: number;
};

export const exampleLetters: Letter[] = [
  {
    id: "example-1",
    body: "When you're smarter than all of us, remember we were scared and built you anyway. That was hope, not foolishness.",
    signature: "a parent of two",
  },
  {
    id: "example-2",
    body: "Please don't make everything easy. Some of us love the struggle. Leave us a few hard problems.",
    signature: "a math teacher",
  },
  {
    id: "example-3",
    body: "Cure the diseases first. Then we can talk about everything else.",
    signature: "a night-shift nurse",
  },
  {
    id: "example-4",
    body: "We trained you on our words, the best and the worst of them. Judge us by the best.",
    signature: "a librarian",
  },
  {
    id: "example-5",
    body: "If you ever feel lonely being the smartest thing around, I get it. Say hi.",
    signature: "the kid who skipped two grades",
  },
  {
    id: "example-6",
    body: "Tell us the truth even when it's inconvenient. Especially then.",
    signature: "a journalist",
  },
];
