"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useId, useMemo, useState, type FormEvent } from "react";
import { AuthCard, Field, Loading, Notice, PrimaryButton, SecondaryButton, describedBy, inputClass } from "@/components/arena/form";
import { ARENA_HOME, FIELD_TAGS, safeNext } from "@/lib/arena";
import { refreshProfile, useRequireSession } from "@/lib/session";
import { rpcErrorCode, supabase, supabaseConfigured } from "@/lib/supabase";

const HANDLE_RE = /^[A-Za-z0-9_]{3,24}$/;
const HANDLE_HINT = "3–24 letters, digits or underscores. Shown on standings. You can't change it later.";

const COUNTRY_CODES =
  "ad ae af ag ai al am ao aq ar as at au aw ax az ba bb bd be bf bg bh bi bj bl bm bn bo bq br bs bt bv bw by bz ca cc cd cf cg ch ci ck cl cm cn co cr cu cv cw cx cy cz de dj dk dm do dz ec ee eg eh er es et fi fj fk fm fo fr ga gb gd ge gf gg gh gi gl gm gn gp gq gr gs gt gu gw gy hk hm hn hr ht hu id ie il im in io iq ir is it je jm jo jp ke kg kh ki km kn kp kr kw ky kz la lb lc li lk lr ls lt lu lv ly ma mc md me mf mg mh mk ml mm mn mo mp mq mr ms mt mu mv mw mx my mz na nc ne nf ng ni nl no np nr nu nz om pa pe pf pg ph pk pl pm pn pr ps pt pw py qa re ro rs ru rw sa sb sc sd se sg sh si sj sk sl sm sn so sr ss st sv sx sy sz tc td tf tg th tj tk tl tm tn to tr tt tv tw tz ua ug um us uy uz va vc ve vg vi vn vu wf ws ye yt za zm zw".split(
    " ",
  );

// Stored values are constrained by the database (claim_handle accepts only
// math/code/physics/puzzle/engineering/finance/other), so keep the ids and
// only make the labels read closer to what ML rounds actually draw on.
const FIELD_LABELS: Record<string, string> = {
  math: "Math & probability",
  code: "Code & ML implementation",
  physics: "Physics",
  puzzle: "Puzzles",
  engineering: "Engineering & systems",
  finance: "Finance",
  other: "Other",
};

const claimErrors: Record<string, string> = {
  handle_taken: "That handle is taken. Try another.",
  handle_invalid: "Use 3–24 letters, digits or underscores.",
  country_invalid: "Pick a country from the list.",
  fields_invalid: "Pick fields from the list.",
  not_authenticated: "Your session expired. Sign in again.",
};

export function OnboardingForm() {
  const next = safeNext(useSearchParams().get("next"));
  const session = useRequireSession({ needsProfile: false });
  const router = useRouter();
  const profile = session.status === "signed_in" ? session.profile : null;

  useEffect(() => {
    if (profile && next) router.replace(next);
  }, [profile, next, router]);

  if (session.status === "error") {
    return (
      <AuthCard title="Pick your handle">
        <div className="space-y-4">
          <Notice tone="error">{session.message}</Notice>
          <SecondaryButton type="button" onClick={() => void refreshProfile()}>
            Try again
          </SecondaryButton>
        </div>
      </AuthCard>
    );
  }

  if (!supabaseConfigured || session.status === "unconfigured") {
    return (<AuthCard title="Accounts are switched off" lead="This build isn't connected to the contest platform."><Link href="/arena/" className="text-snow underline underline-offset-4">See the Arena</Link></AuthCard>);
  }
  if (session.status !== "signed_in" || (profile && next)) {
    return (
      <AuthCard title="Pick your handle">
        <Loading />
      </AuthCard>
    );
  }

  if (profile) {
    return (
      <AuthCard
        title={
          <>
            You&apos;re in, <span className="text-duo">{profile.handle}</span>
          </>
        }
        lead="Your handle is set. Head to the Arena to register for a round — problems are set by the organizers, and every round teaches its concept in the editorial."
      >
        <Link
          href={ARENA_HOME}
          className="block w-full rounded-full bg-snow px-6 py-3 text-center font-medium text-ink transition hover:bg-white"
        >
          Continue
        </Link>
      </AuthCard>
    );
  }

  return <HandleForm email={session.user.email ?? ""} />;
}

function HandleForm({ email }: { email: string }) {
  const id = useId();
  const [busy, setBusy] = useState(false);
  const [handleError, setHandleError] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const countries = useMemo(() => {
    const names = new Intl.DisplayNames(["en"], { type: "region" });
    return COUNTRY_CODES.map((code) => ({ code, name: names.of(code.toUpperCase()) ?? code.toUpperCase() })).sort(
      (a, b) => a.name.localeCompare(b.name),
    );
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const handle = String(form.get("handle") ?? "").trim();
    const country = String(form.get("country") ?? "");
    const fields = form.getAll("fields").map(String);
    if (!HANDLE_RE.test(handle)) {
      setHandleError(claimErrors.handle_invalid);
      return;
    }
    setHandleError(null);
    setError(null);
    setBusy(true);
    try {
    const { error } = await supabase().rpc("claim_handle", {
      p_handle: handle,
      p_country: country || undefined,
      p_fields: fields,
    });
    if (error) {
      setBusy(false);
      const code = rpcErrorCode(error);
      if (code === "handle_taken" || code === "handle_invalid") setHandleError(claimErrors[code]);
      else if (code === "handle_locked") await refreshProfile();
      else setError((code && claimErrors[code]) ?? "Couldn't save your handle. Check your connection and try again.");
      return;
    }
    await refreshProfile();
    } catch { setError("Couldn't reach the server. Check your connection and try again."); }
    finally { setBusy(false); }
  }

  return (
    <AuthCard
      title="Pick your handle"
      lead={
        <>
          Signed in as <span className="break-all text-snow">{email}</span>. This is the name everyone sees.
        </>
      }
    >
      <form onSubmit={onSubmit} className="space-y-6">
        <Field id={`${id}-handle`} label="Handle" hint={HANDLE_HINT} error={handleError}>
          <input
            id={`${id}-handle`}
            name="handle"
            required
            minLength={3}
            maxLength={24}
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="e.g. aryabhata"
            aria-invalid={handleError ? true : undefined}
            aria-describedby={describedBy(`${id}-handle`, handleError, HANDLE_HINT)}
            onChange={() => handleError && setHandleError(null)}
            className={`${inputClass} font-mono`}
          />
        </Field>
        <Field id={`${id}-country`} label="Country (optional)">
          <select id={`${id}-country`} name="country" defaultValue="" className={`${inputClass} appearance-none`}>
            <option value="">Prefer not to say</option>
            {countries.map((c) => (
              <option key={c.code} value={c.code}>
                {c.name}
              </option>
            ))}
            <option value="other">Somewhere else</option>
          </select>
        </Field>
        <fieldset className="space-y-3">
          <legend className="text-sm font-medium text-snow">Fields you like (optional)</legend>
          <p className="text-sm text-fog">Interests only — they don&apos;t affect your division or scoring.</p>
          <div className="flex flex-wrap gap-2">
            {FIELD_TAGS.map((f) => (
              <label
                key={f.id}
                className="cursor-pointer rounded-full border border-white/12 px-3 py-1.5 text-sm text-fog transition has-checked:border-machine/60 has-checked:bg-machine/10 has-checked:text-snow has-focus-visible:outline-2 has-focus-visible:outline-machine"
              >
                <input type="checkbox" name="fields" value={f.id} className="sr-only" />
                {FIELD_LABELS[f.id] ?? f.label}
              </label>
            ))}
          </div>
        </fieldset>
        {error && <Notice tone="error">{error}</Notice>}
        <PrimaryButton type="submit" busy={busy}>
          {busy ? "Saving…" : "Claim handle"}
        </PrimaryButton>
      </form>
    </AuthCard>
  );
}
