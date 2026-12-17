import type { Database } from "@/lib/db-types";

type Row<T extends keyof Database["public"]["Tables"]> = Database["public"]["Tables"][T]["Row"];

export type GauntletAttempt = Pick<
  Row<"gauntlet_attempts">,
  "id" | "problem_id" | "model" | "mode" | "tools_on" | "try_number" | "model_answer" | "is_correct"
>;

/** A model column in the gauntlet grid; mode and tools are saved with each try. */
export type GauntletModel = Pick<GauntletAttempt, "model" | "mode" | "tools_on">;

export type ProblemSecret = Pick<Row<"problem_secrets">, "problem_id" | "answer" | "tolerance" | "reference_solution">;

export type CheckerAssignment = Pick<
  Row<"checker_assignments">,
  "problem_id" | "checker_id" | "started_at" | "submitted_at" | "answer" | "is_correct"
> & { checker: { handle: string } | null };

export type AdminProblem = Pick<
  Row<"problems">,
  | "id"
  | "title"
  | "field_tag"
  | "statement"
  | "image_path"
  | "image_alt"
  | "answer_format"
  | "answer_kind"
  | "status"
  | "gauntlet"
  | "validation"
  | "admin_note"
  | "letter"
  | "points"
  | "created_at"
  | "setter_id"
> & {
  setter: { handle: string } | null;
  secret: ProblemSecret | null;
  attempts: GauntletAttempt[];
  checks: CheckerAssignment[];
};

/** Shape of `round_zero_summary`. */
export type RoundZeroSummary = {
  submitted: number;
  invalid: number;
  untested: number;
  survivors: number;
  near_misses: number;
  dropped: number;
  validated: number;
  validated_setters: number;
  open_checks: number;
  decision: "go" | "rerun" | "kill";
};
