const url = (process.env.NEXT_PUBLIC_SITE_URL || "https://thiink.si").replace(/\/+$/, "");

export const site = {
  name: "thiink.si",
  url,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  displayUrl: url.replace(/^https?:\/\//, ""),
  tagline: "Critical thinking for the superintelligence era.",
  description:
    "thiink.si is a research company working on the problems of the superintelligence era — human judgment, evaluation, machine learning and the core mathematics beneath it. The Arena is our community training ground: creative rated contests for college students, realistic company decisions, teaching editorials and a published AI baseline. No job guarantees.",
  handle: "@thiinksi",
  contact: "hello@thiink.si",
  nav: [
    { label: "Arena", href: "/arena/" },
    { label: "Manifesto", href: "/manifesto/" },
    { label: "Rules", href: "/rules/" },
    { label: "Curriculum", href: "/#curriculum" },
  ],
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/thiink-si/" },
    { label: "X", href: "https://x.com/thiinksi" },
    { label: "Instagram", href: "https://instagram.com/thiinksi" },
    { label: "YouTube", href: "https://youtube.com/@thiinksi" },
    { label: "TikTok", href: "https://tiktok.com/@thiinksi" },
  ],
};

export const newsletter = {
  action: process.env.NEXT_PUBLIC_NEWSLETTER_URL || "",
  emailField: process.env.NEXT_PUBLIC_NEWSLETTER_EMAIL_FIELD || "email",
};

export const questions = [
  "Will SI take my job?",
  "Who controls it?",
  "Can it be aligned?",
  "What should my kids learn?",
  "Is it conscious?",
  "How fast is it coming?",
  "Who wins the race?",
  "What happens to money?",
  "Can we switch it off?",
  "What is still uniquely human?",
];
