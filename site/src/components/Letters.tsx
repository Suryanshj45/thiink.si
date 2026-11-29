"use client";

import { useId, useMemo, useState, type FormEvent } from "react";
import { exampleLetters, type Letter } from "@/content/letters";
import { useMounted, useStoredString } from "@/lib/client-store";

const LETTERS_KEY = "thiink:letters:v1";
const MAX_LENGTH = 280;
const MIN_LENGTH = 10;

function parseLetters(raw: string | null): Letter[] {
  if (!raw) return [];
  try {
    const value = JSON.parse(raw);
    return Array.isArray(value) ? value.filter((l) => typeof l?.body === "string") : [];
  } catch {
    return [];
  }
}

export function Letters() {
  const id = useId();
  const mounted = useMounted();
  const [raw, setRaw] = useStoredString(LETTERS_KEY);
  const mine = useMemo(() => parseLetters(raw), [raw]);
  const [body, setBody] = useState("");
  const [signature, setSignature] = useState("");
  const [justSealed, setJustSealed] = useState(false);
  const canSeal = body.trim().length >= MIN_LENGTH;

  function seal(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!canSeal) return;
    const letter: Letter = {
      id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
      body: body.trim().slice(0, MAX_LENGTH),
      signature: signature.trim().slice(0, 40) || "a curious human",
      createdAt: Date.now(),
    };
    setRaw(JSON.stringify([letter, ...mine].slice(0, 50)));
    setBody("");
    setSignature("");
    setJustSealed(true);
    setTimeout(() => setJustSealed(false), 4000);
  }

  function remove(letterId: string) {
    setRaw(JSON.stringify(mine.filter((l) => l.id !== letterId)));
  }

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <form
        onSubmit={seal}
        className="h-fit rounded-[2rem] border border-white/10 bg-ink-2 p-6 sm:p-8 lg:sticky lg:top-28"
      >
        <label htmlFor={`${id}-body`} className="font-serif text-3xl">
          Dear Superintelligence,
        </label>
        <textarea
          id={`${id}-body`}
          value={body}
          onChange={(e) => setBody(e.target.value.slice(0, MAX_LENGTH))}
          rows={6}
          maxLength={MAX_LENGTH}
          placeholder="What do you want the smartest mind ever built to know about us?"
          className="mt-5 w-full resize-none rounded-2xl border border-white/10 bg-white/[0.03] p-4 font-serif text-xl leading-snug text-snow placeholder:text-white/30 focus:border-white/30 focus:outline-none"
        />
        <div className="mt-2 flex justify-end font-mono text-xs tabular-nums text-fog">
          {body.length}/{MAX_LENGTH}
        </div>
        <label htmlFor={`${id}-sig`} className="mt-4 block font-mono text-xs uppercase tracking-[0.16em] text-fog">
          Sign as (optional)
        </label>
        <input
          id={`${id}-sig`}
          value={signature}
          onChange={(e) => setSignature(e.target.value)}
          maxLength={40}
          placeholder="a curious human"
          className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-snow placeholder:text-white/30 focus:border-white/30 focus:outline-none"
        />
        <button
          type="submit"
          disabled={!canSeal}
          className="bg-duo mt-6 w-full rounded-full px-6 py-3.5 font-medium text-ink transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Seal the letter
        </button>
        <p aria-live="polite" className="mt-4 min-h-10 text-sm leading-relaxed text-fog">
          {justSealed
            ? "Sealed. It's pinned to the wall. 🔏"
            : "Letters stay sealed on your device until the public wall opens at launch."}
        </p>
      </form>

      <ul className="columns-1 gap-4 md:columns-2">
        {mounted &&
          mine.map((letter) => (
            <li key={letter.id} className="mb-4 break-inside-avoid">
              <LetterCard letter={letter} mine onRemove={() => remove(letter.id)} />
            </li>
          ))}
        {exampleLetters.map((letter) => (
          <li key={letter.id} className="mb-4 break-inside-avoid">
            <LetterCard letter={letter} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function LetterCard({ letter, mine = false, onRemove }: { letter: Letter; mine?: boolean; onRemove?: () => void }) {
  return (
    <article
      className={`group relative rounded-3xl border p-6 transition ${
        mine
          ? "border-transparent [background:linear-gradient(var(--color-ink-2),var(--color-ink-2))_padding-box,linear-gradient(120deg,var(--color-human),var(--color-bloom),var(--color-machine))_border-box]"
          : "border-white/8 bg-white/[0.02] hover:border-white/15"
      }`}
    >
      <p className="font-serif text-xl leading-snug text-snow/95 text-pretty">&ldquo;{letter.body}&rdquo;</p>
      <div className="mt-5 flex items-center justify-between gap-3 font-mono text-xs text-fog">
        <span className="truncate">— {letter.signature}</span>
        {mine ? (
          <span className="flex shrink-0 items-center gap-3">
            <span className="text-snow">Yours</span>
            <button type="button" onClick={onRemove} className="text-white/40 transition hover:text-rose-300">
              Remove
            </button>
          </span>
        ) : (
          <span className="shrink-0 rounded-full border border-white/10 px-2 py-0.5 text-white/45">Example</span>
        )}
      </div>
    </article>
  );
}
