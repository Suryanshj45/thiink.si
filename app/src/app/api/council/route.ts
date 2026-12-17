import { NextResponse } from "next/server";
import { isInviteValid } from "@/lib/invite";
import type { DecisionIntake } from "@/lib/types";

// POST /api/council — convene the four-mind council on a decision intake.
//
// TODO (provider wiring, needs Suryansh's approval + secure keys):
//  1. Auth: verify Supabase session (or anonymous session) + invite code.
//  2. Rate limit + per-user daily cap + spend kill switch.
//  3. Research step: build a SANITISED topic brief from the intake (private
//     details never enter search queries), call SEARCH_PROVIDER, keep only
//     returned sources for citation.
//  4. Council step: call LLM_PROVIDER once per mind (Researcher, Sceptic,
//     Simulator, Future Self) with structured-output schemas, then a
//     synthesis call for the brief. Council runs take 1–2 minutes: move to
//     an async job (Cloudflare Queues) + polling/streaming progress.
//  5. Persist decision + council_run + takes + sources + brief (service role,
//     server-side only). Log per-run cost.
//  6. Return { brief } matching src/lib/types.ts DecisionBrief.
export async function POST(request: Request) {
  if (!isInviteValid(request.headers.get("x-invite-code"))) {
    return NextResponse.json({ error: "invite_required" }, { status: 403 });
  }
  let intake: Partial<DecisionIntake>;
  try {
    intake = (await request.json()) as Partial<DecisionIntake>;
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }
  if (!intake.question || intake.question.length < 8 || !Array.isArray(intake.options) || intake.options.length < 2) {
    return NextResponse.json({ error: "intake_invalid" }, { status: 422 });
  }
  return NextResponse.json(
    { error: "providers_not_wired", detail: "LLM/search providers not configured yet." },
    { status: 501 },
  );
}
