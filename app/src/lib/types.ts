export type MindId = "researcher" | "sceptic" | "simulator" | "future_self";

export interface DecisionIntake {
  question: string;
  options: string[];
  context: string;
  constraints: string;
  success: string;
  fear: string;
  horizon: "3 months" | "1 year" | "3 years" | "5+ years";
  reversibility: "easily_reversible" | "costly_to_reverse" | "mostly_irreversible";
  values: string[];
}

export interface CouncilTake {
  mind: MindId;
  headline: string;
  take: string;
  leansToOptionIndex: number | null;
  keyPoints: string[];
}

export interface SourceRef {
  title: string;
  url: string;
  publishedAt?: string;
  claim: string;
}

export interface DecisionBrief {
  recommendation: string;
  recommendedOptionIndex: number;
  confidencePercent: number;
  summary: string;
  dissent: string;
  risks: { risk: string; severity: "low" | "medium" | "high"; mitigation: string }[];
  whatWouldChange: string[];
  nextActions: { action: string; timeframe: string; why: string }[];
  council: CouncilTake[];
  sources: SourceRef[];
  uncertaintyNote: string;
}
