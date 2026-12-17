import { NextResponse } from "next/server";
import { isInviteValid } from "@/lib/invite";

// POST /api/world-watch — re-check a saved decision against current evidence.
// Body: { decisionId: string }
//
// TODO (provider wiring, needs Suryansh's approval + secure keys):
//  1. Auth + ownership check (decision belongs to caller).
//  2. Sanitised research refresh via SEARCH_PROVIDER (no private details).
//  3. LLM comparison vs stored brief: material change? recommendation holds?
//     what to watch next. Cite only returned sources.
//  4. Persist world_watch_checks row with date + cost; return the check.
export async function POST(request: Request) {
  if (!isInviteValid(request.headers.get("x-invite-code"))) {
    return NextResponse.json({ error: "invite_required" }, { status: 403 });
  }
  let body: { decisionId?: string };
  try {
    body = (await request.json()) as { decisionId?: string };
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }
  if (!body.decisionId) {
    return NextResponse.json({ error: "decision_id_required" }, { status: 422 });
  }
  return NextResponse.json(
    { error: "providers_not_wired", detail: "LLM/search providers not configured yet." },
    { status: 501 },
  );
}
