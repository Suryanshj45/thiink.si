export type Puzzle = {
  question: string;
  options: string[];
  answer: number;
  trap: string;
  machine: string;
};

export const puzzles: Puzzle[] = [
  {
    question:
      "A bat and a ball cost $1.10 in total. The bat costs $1.00 more than the ball. How much does the ball cost?",
    options: ["10¢", "5¢", "1¢", "55¢"],
    answer: 1,
    trap: "Your gut says 10¢. But then the bat is $1.10 and the total is $1.20. Ball 5¢ + bat $1.05 = $1.10.",
    machine:
      "Early chatbots often echoed the human gut answer. Models that reason step by step catch it. The same fix works for you: slow down for one extra step.",
  },
  {
    question: "How many times does the letter “r” appear in the word “strawberry”?",
    options: ["1", "2", "3", "4"],
    answer: 2,
    trap: "Most people hear the double “rr” as one sound and answer 2. Spell it out: st-r-awbe-r-r-y.",
    machine:
      "This one famously tripped AI models. They read text in chunks called tokens, not letters, so counting characters was surprisingly hard. Newer models usually get it right.",
  },
  {
    question: "Which number is bigger: 9.11 or 9.9?",
    options: ["9.11", "9.9", "They are equal"],
    answer: 1,
    trap: "Software versions trained us to think 9.11 comes after 9.9. As decimals, 9.9 = 9.90, which beats 9.11.",
    machine:
      "A well-known AI stumble. Version numbers and dates in training data pulled models toward 9.11. Context shapes intuition, for humans and machines alike.",
  },
  {
    question:
      "A patch of lily pads doubles in size every day. It takes 48 days to cover the whole lake. How long does it take to cover half the lake?",
    options: ["24 days", "36 days", "46 days", "47 days"],
    answer: 3,
    trap: "Halving the time feels right, but doubling runs backwards one step: half-covered on day 47, full on day 48.",
    machine:
      "Exponential thinking is the core skill of the SI era. Growth that doubles looks like nothing for weeks, until the last day.",
  },
  {
    question:
      "If 5 machines make 5 widgets in 5 minutes, how long would 100 machines take to make 100 widgets?",
    options: ["100 minutes", "20 minutes", "5 minutes", "1 minute"],
    answer: 2,
    trap: "Each machine makes one widget in 5 minutes. More machines, same time.",
    machine:
      "Pattern-matching says 100. Rate-thinking says 5. Reasoning models are trained to spot exactly this kind of surface pattern.",
  },
  {
    question: "Alice has 3 brothers and 2 sisters. How many sisters does Alice's brother have?",
    options: ["1", "2", "3", "4"],
    answer: 2,
    trap: "Easy to forget Alice herself. Her brother has her two sisters plus Alice: 3.",
    machine:
      "Researchers used versions of this “Alice” question to show strong AI models failing simple reasoning. Tiny wording changes can expose memorization.",
  },
  {
    question: "You're running a race and you overtake the person in 2nd place. What place are you in now?",
    options: ["1st", "2nd", "3rd"],
    answer: 1,
    trap: "You took their spot, not the leader's. You're now 2nd.",
    machine:
      "Simple for machines that model the situation, hard for anyone answering on vibes. Thinking means simulating, not reciting.",
  },
  {
    question: "How many months of the year have 28 days?",
    options: ["1", "2", "12", "It depends on leap years"],
    answer: 2,
    trap: "Every month has at least 28 days. February just stops there.",
    machine:
      "Good test of whether a mind answers the question asked or the question it expected. Both humans and AI default to the expected one.",
  },
  {
    question: "A farmer has 17 sheep. All but 9 run away. How many are left?",
    options: ["8", "9", "17", "0"],
    answer: 1,
    trap: "“All but 9” means 9 stay. The subtraction reflex says 8.",
    machine:
      "Language models are good at parsing phrases like “all but”, until the numbers make the arithmetic reflex louder than the grammar.",
  },
  {
    question:
      "Three doors: a car is behind one, goats behind the others. You pick door 1. The host, who knows where the car is, opens door 3 to show a goat. Should you switch to door 2?",
    options: ["Yes, switch", "No, stay", "It doesn't matter"],
    answer: 0,
    trap: "It feels like 50/50. But your first pick had a 1/3 chance. The host's informed choice moves the other 2/3 onto door 2.",
    machine:
      "Models ace the classic version. Change the rules (say, the host opens a door at random) and many repeat the memorized answer anyway. Memorizing isn't thinking.",
  },
  {
    question: "How much dirt is in a hole that is 3 m wide, 3 m long and 2 m deep?",
    options: ["18 m³", "9 m³", "6 m³", "None"],
    answer: 3,
    trap: "It's a hole. The numbers were a distraction.",
    machine:
      "Trick questions test whether a mind models the world or just the numbers. World models are the frontier for both of us.",
  },
  {
    question: "At exactly 3:15, what is the angle between the hour and minute hands of a clock?",
    options: ["0°", "7.5°", "15°", "90°"],
    answer: 1,
    trap: "The hour hand moves too. By 3:15 it's a quarter of the way from 3 to 4: a quarter of 30° = 7.5°.",
    machine:
      "Fitting for us: on the SI Clock, the hour hand is always creeping, even when nobody is looking.",
  },
  {
    question:
      "A drawer holds 10 black and 10 white socks, all mixed. In the dark, how many socks must you take to be sure of a matching pair?",
    options: ["2", "3", "11", "21"],
    answer: 1,
    trap: "With only two colors, any 3 socks must include two of the same color. That's the pigeonhole principle.",
    machine:
      "Machines handle this well because it's pure logic. Humans tend to overthink it by counting worst cases for one specific color.",
  },
  {
    question:
      "Fold a 0.1 mm sheet of paper in half 42 times (pretend you could). Roughly how thick is it?",
    options: ["About 44 cm", "About 4 km", "About 440 km", "Past the Moon"],
    answer: 3,
    trap: "42 doublings multiplies by about 4.4 trillion. 0.1 mm × 4.4 trillion ≈ 440,000 km. The Moon is about 384,000 km away.",
    machine:
      "This is why AI timelines keep surprising people. Compounding feels linear right up until it isn't.",
  },
];
