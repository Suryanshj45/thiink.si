"use client";

import { useEffect, useId, useMemo, useState, type FormEvent } from "react";
import { FIELD_TAGS } from "@/lib/arena";
import { RpcError, errorMessage, unwrap } from "@/lib/rounds";
import { supabase } from "@/lib/supabase";
import { Field, Notice, PrimaryButton, describedBy, inputClass } from "./form";
import { ProblemStatement } from "./ProblemStatement";

export const ANSWER_KINDS = [
  {
    id: "integer",
    label: "Integer",
    format: "A single integer",
    hint: "For example 1021. Spaces and thousands separators are ignored when judging.",
  },
  {
    id: "fraction",
    label: "Exact fraction",
    format: "An exact fraction p/q",
    hint: "For example 7/12. Equal values also match: 2/4 and 0.5 both match 1/2.",
  },
  {
    id: "decimal",
    label: "Decimal with tolerance",
    format: "A decimal number",
    hint: "For example 64.6. Answers within the tolerance count as correct.",
  },
  {
    id: "text",
    label: "Exact text",
    format: "A single word",
    hint: "Matched ignoring case and extra spaces. Use a number when you can.",
  },
] as const;

export type AnswerKind = (typeof ANSWER_KINDS)[number]["id"];

type FieldName = "title" | "field" | "kind" | "format" | "statement" | "image" | "imageAlt" | "answer" | "tolerance" | "solution" | "original";
type Errors = Partial<Record<FieldName, string>>;

const FIELD_ORDER: FieldName[] = ["title", "field", "kind", "format", "statement", "image", "imageAlt", "answer", "tolerance", "solution", "original"];

const IMAGE_TYPES: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "image/gif": "gif",
};
const IMAGE_MAX_BYTES = 5 * 1024 * 1024;

const SERVER_FIELDS: Record<string, FieldName> = {
  title_invalid: "title",
  field_invalid: "field",
  answer_kind_invalid: "kind",
  answer_format_invalid: "format",
  statement_invalid: "statement",
  image_invalid: "image",
  answer_invalid: "answer",
  solution_required: "solution",
  originality_required: "original",
};

/** Same rules as private.parse_number in the database. */
function parseNumber(raw: string): number | null {
  let s = raw.replace(/ /g, "");
  if (/^[+-]?\d{1,3}(,\d{3})+(\.\d+)?$/.test(s)) s = s.replace(/,/g, "");
  return s.length >= 1 && s.length <= 100 && /^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d{1,3})?$/.test(s) ? Number(s) : null;
}

function answerError(kind: AnswerKind, answer: string): string | null {
  if (!answer) return "Enter the answer.";
  if (answer.length > 200) return "Keep the answer to 200 characters.";
  if (kind === "integer") {
    const n = parseNumber(answer);
    return n !== null && Number.isInteger(n) ? null : "Enter a whole number, like 1021.";
  }
  if (kind === "fraction") {
    const parts = answer.replace(/ /g, "").split("/");
    const ok =
      parts.length === 1
        ? parseNumber(parts[0]) !== null
        : parts.length === 2 && parseNumber(parts[0]) !== null && ![null, 0].includes(parseNumber(parts[1]));
    return ok ? null : "Enter a fraction like 7/12, or a number.";
  }
  if (kind === "decimal") return parseNumber(answer) !== null ? null : "Enter a number, like 64.6.";
  return null;
}

function lengthError(value: string, min: number, max: number, short: string): string | null {
  if (value.length < min) return short;
  if (value.length > max) return `Keep it to ${max.toLocaleString("en")} characters.`;
  return null;
}

/**
 * Setter's problem form. Checks every field before calling submit_problem and shows the
 * database's own errors next to the matching field. Round-level rejections (limit reached,
 * setting closed) go to `onRejected` so the page can refresh and explain them.
 */
export function ProblemForm({
  roundId,
  used,
  max,
  onSubmitted,
  onRejected,
}: {
  roundId: number;
  used: number;
  max: number;
  onSubmitted: (title: string) => void;
  onRejected: (error: RpcError) => void;
}) {
  const id = useId();
  const [kind, setKind] = useState<AnswerKind>("integer");
  const [format, setFormat] = useState<string>(ANSWER_KINDS[0].format);
  const [formatEdited, setFormatEdited] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [title, setTitle] = useState("");
  const [statement, setStatement] = useState("");
  const imagePreview = useMemo(() => (imageFile ? URL.createObjectURL(imageFile) : null), [imageFile]);

  useEffect(() => {
    return () => {
      if (imagePreview) URL.revokeObjectURL(imagePreview);
    };
  }, [imagePreview]);
  const kindInfo = ANSWER_KINDS.find((k) => k.id === kind) ?? ANSWER_KINDS[0];

  const fid = (name: FieldName) => `${id}-${name}`;
  const clear = (name: FieldName) => errors[name] && setErrors((e) => ({ ...e, [name]: undefined }));
  const aria = (name: FieldName, hint?: string) => ({
    id: fid(name),
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": describedBy(fid(name), errors[name], hint),
  });

  function onKindChange(next: AnswerKind) {
    setKind(next);
    if (!formatEdited) setFormat(ANSWER_KINDS.find((k) => k.id === next)?.format ?? "");
    setErrors((e) => ({ ...e, kind: undefined, answer: undefined, tolerance: undefined }));
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const text = (name: string) => String(data.get(name) ?? "").trim();
    const values = {
      title: text("title"),
      field: text("field"),
      format: format.trim(),
      statement: text("statement"),
      answer: text("answer"),
      tolerance: text("tolerance"),
      solution: text("solution"),
      imageAlt: text("imageAlt"),
      original: data.get("original") === "on" && data.get("unpublished") === "on",
    };

    const found: Errors = {};
    const set = (name: FieldName, message: string | null) => {
      if (message) found[name] = message;
    };
    set("title", lengthError(values.title, 3, 120, "Give it a title of at least 3 characters."));
    set("field", values.field ? null : "Pick a field.");
    set("format", lengthError(values.format, 3, 200, "Tell solvers what to enter, in at least 3 characters."));
    set("statement", lengthError(values.statement, 20, 20000, "Write the full statement: at least 20 characters."));
    set("answer", answerError(kind, values.answer));
    if (kind === "decimal") {
      const t = parseNumber(values.tolerance);
      set("tolerance", t !== null && t >= 0 ? null : "Enter how far off an answer can be, like 0.05.");
    }
    if (imageFile) {
      set(
        "image",
        !IMAGE_TYPES[imageFile.type]
          ? "Use a PNG, JPEG, WebP or GIF image."
          : imageFile.size > IMAGE_MAX_BYTES
            ? "Keep the image under 5 MB."
            : null,
      );
      set("imageAlt", lengthError(values.imageAlt, 3, 500, "Describe the image briefly for screen readers (3–500 characters)."));
    } else if (values.imageAlt) {
      set("image", "Choose an image, or clear the image description.");
    }
    set("solution", lengthError(values.solution, 10, 20000, "Show how to reach the answer: at least 10 characters."));
    set("original", values.original ? null : "Confirm both statements to submit.");

    setErrors(found);
    setFormError(null);
    const first = FIELD_ORDER.find((name) => found[name]);
    if (first) {
      document.getElementById(fid(first))?.focus();
      return;
    }

    setBusy(true);
    try {
      let imagePath: string | null = null;
      if (imageFile) {
        const { data: userData, error: userError } = await supabase().auth.getUser();
        if (userError || !userData.user) throw new RpcError("not_authenticated", "Your session expired. Sign in again.");
        imagePath = `${userData.user.id}/${crypto.randomUUID()}.${IMAGE_TYPES[imageFile.type]}`;
        const { error: uploadError } = await supabase()
          .storage.from("problem-images")
          .upload(imagePath, imageFile, { contentType: imageFile.type, upsert: false });
        if (uploadError) {
          setErrors({ image: "The image upload failed. Check your connection and try again." });
          document.getElementById(fid("image"))?.focus();
          return;
        }
      }
      await unwrap(
        supabase().rpc("submit_problem", {
          p_round_id: roundId,
          p_title: values.title,
          p_field_tag: values.field,
          p_statement: values.statement,
          p_answer_format: values.format,
          p_answer_kind: kind,
          p_answer: values.answer,
          // The generated types miss that p_tolerance is nullable; it must be null unless the kind is decimal.
          p_tolerance: (kind === "decimal" ? parseNumber(values.tolerance) : null) as number,
          p_reference_solution: values.solution,
          p_original: values.original,
          p_image_path: imagePath,
          p_image_alt: imageFile ? values.imageAlt : null,
        }),
      );
      form.reset();
      setImageFile(null);
      setTitle("");
      setStatement("");
      setKind("integer");
      setFormat(ANSWER_KINDS[0].format);
      setFormatEdited(false);
      onSubmitted(values.title);
    } catch (err) {
      const field = err instanceof RpcError && err.code ? SERVER_FIELDS[err.code] : undefined;
      if (field) {
        setErrors({ [field]: errorMessage(err) });
        document.getElementById(fid(field))?.focus();
      } else if (err instanceof RpcError && err.code) {
        onRejected(err);
      } else {
        setFormError(errorMessage(err));
      }
    } finally {
      setBusy(false);
    }
  }

  const titleHint = "Shown on the problem list once the round starts.";
  const formatHint = "Exactly what solvers should enter, e.g. \u201ca single integer\u201d or \u201ca decimal to 3 significant figures\u201d.";
  const statementHint =
    "Exactly what solvers see. Maths in LaTeX: $x_i^2$ inline, $$...$$ on its own line for display. Code and DSL tokens in `backticks` stay literal; write \\$ for a currency dollar. Self-contained: no hints.";
  const imageHint = "Optional. PNG, JPEG, WebP or GIF, up to 5 MB. It stays private until the round opens.";
  const imageAltHint = "Brief description for screen readers. Describe what the image shows without giving away the answer.";
  const toleranceHint = "The largest difference from your answer that still counts, e.g. 0.05.";
  const solutionHint = "Full working, so organizers can verify the answer. Add a short program if one confirms it.";

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      <Field id={fid("title")} label="Title" hint={titleHint} error={errors.title}>
        <input
          {...aria("title", titleHint)}
          name="title"
          maxLength={120}
          autoComplete="off"
          placeholder="Leaky tank"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            clear("title");
          }}
          className={inputClass}
        />
      </Field>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id={fid("field")} label="Field" error={errors.field}>
          <select {...aria("field")} name="field" defaultValue="math" className={`${inputClass} appearance-none`}>
            {FIELD_TAGS.map((f) => (
              <option key={f.id} value={f.id}>
                {f.label}
              </option>
            ))}
          </select>
        </Field>
        <Field id={fid("kind")} label="Answer type" hint="How the judge compares answers." error={errors.kind}>
          <select
            {...aria("kind", "How the judge compares answers.")}
            value={kind}
            onChange={(e) => onKindChange(e.target.value as AnswerKind)}
            className={`${inputClass} appearance-none`}
          >
            {ANSWER_KINDS.map((k) => (
              <option key={k.id} value={k.id}>
                {k.label}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field id={fid("format")} label="Answer format (shown to solvers)" hint={formatHint} error={errors.format}>
        <input
          {...aria("format", formatHint)}
          maxLength={200}
          autoComplete="off"
          value={format}
          onChange={(e) => {
            setFormat(e.target.value);
            setFormatEdited(true);
            clear("format");
          }}
          className={inputClass}
        />
      </Field>

      <Field id={fid("statement")} label="Statement" hint={statementHint} error={errors.statement}>
        <textarea
          {...aria("statement", statementHint)}
          name="statement"
          rows={8}
          maxLength={20000}
          placeholder={"A tank drains at rate $r(t) = k\\sqrt{h(t)}$…"}
          value={statement}
          onChange={(e) => {
            setStatement(e.target.value);
            clear("statement");
          }}
          className={`${inputClass} min-h-40 resize-y font-mono text-sm leading-relaxed`}
        />
        <details className="disclosure mt-3 rounded-md border border-white/10 bg-white/[0.02] px-4 py-3 text-sm leading-6 text-fog">
          <summary className="cursor-pointer font-medium text-snow">
            LaTeX and formatting syntax
          </summary>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>
              Inline maths: <code className="font-mono text-snow">$P(A \mid B) = \frac{"{P(B \mid A)P(A)}"}{"{P(B)}"}$</code>{" "}
              — also <code className="font-mono text-snow">\(x_i^2\)</code>.
            </li>
            <li>
              Display maths on its own line:{" "}
              <code className="font-mono text-snow">$$\sum_{"{i=1}"}^{"{n}"} x_i \le C$$</code> — also{" "}
              <code className="font-mono text-snow">\[ ... \]</code>.
            </li>
            <li>
              Code and DSL tokens stay literal in backticks:{" "}
              <code className="font-mono text-snow">`PAY 10000; REF 20`</code>; fenced ``` blocks
              render as copyable code. Maths never runs inside code.
            </li>
            <li>
              Currency: write <code className="font-mono text-snow">\$40</code> for a literal
              dollar sign.
            </li>
            <li>
              Structure: <code className="font-mono text-snow">## Heading</code>,{" "}
              <code className="font-mono text-snow">- bullet</code>, pipe tables, and{" "}
              <code className="font-mono text-snow">Answer format: ...</code> as the last line.
              Invalid LaTeX shows in red mono in the preview — fix it before submitting.
            </li>
          </ul>
        </details>
        {statement.trim() && (
          <div className="mt-4 rounded-md border border-white/10 bg-ink-2 px-5 py-5">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.08em] text-mist">
              Solver preview
            </p>
            <ProblemStatement statement={statement} title={title || undefined} />
          </div>
        )}
      </Field>

      <Field id={fid("image")} label="Image (optional)" hint={imageHint} error={errors.image}>
        <input
          {...aria("image", imageHint)}
          name="image"
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          onChange={(e) => {
            setImageFile(e.target.files?.[0] ?? null);
            clear("image");
          }}
          className={`${inputClass} file:mr-3 file:rounded-full file:border-0 file:bg-white/10 file:px-3 file:py-1 file:text-sm file:text-snow`}
        />
        {imagePreview && (
          // Local preview of the chosen file, before upload.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={imagePreview} alt="" className="mt-3 max-h-64 w-auto max-w-full rounded-2xl border border-white/10 object-contain" />
        )}
      </Field>

      {imageFile && (
        <Field id={fid("imageAlt")} label="Image description (alt text)" hint={imageAltHint} error={errors.imageAlt}>
          <input
            {...aria("imageAlt", imageAltHint)}
            name="imageAlt"
            maxLength={500}
            autoComplete="off"
            placeholder="A 4×4 grid of coloured squares"
            onChange={() => clear("imageAlt")}
            className={inputClass}
          />
        </Field>
      )}

      <div className={`grid gap-6 ${kind === "decimal" ? "sm:grid-cols-2" : ""}`}>
        <Field
          id={fid("answer")}
          label="Answer (only you and the organizers see it)"
          hint={kindInfo.hint}
          error={errors.answer}
        >
          <input
            {...aria("answer", kindInfo.hint)}
            name="answer"
            maxLength={200}
            autoComplete="off"
            spellCheck={false}
            onChange={() => clear("answer")}
            className={`${inputClass} font-mono`}
          />
        </Field>
        {kind === "decimal" && (
          <Field id={fid("tolerance")} label="Tolerance (±)" hint={toleranceHint} error={errors.tolerance}>
            <input
              {...aria("tolerance", toleranceHint)}
              name="tolerance"
              inputMode="decimal"
              autoComplete="off"
              placeholder="0.05"
              onChange={() => clear("tolerance")}
              className={`${inputClass} font-mono`}
            />
          </Field>
        )}
      </div>

      <Field id={fid("solution")} label="Reference solution (organizers only)" hint={solutionHint} error={errors.solution}>
        <textarea
          {...aria("solution", solutionHint)}
          name="solution"
          rows={6}
          maxLength={20000}
          onChange={() => clear("solution")}
          className={`${inputClass} min-h-32 resize-y leading-relaxed`}
        />
      </Field>

      <fieldset
        className="space-y-3"
        aria-describedby={errors.original ? `${fid("original")}-error` : undefined}
      >
        <legend className="text-sm font-medium text-snow">Originality</legend>
        {[
          { name: "original", text: "I wrote this myself. It isn't copied or reworded from a book, contest, paper or website." },
          { name: "unpublished", text: "I haven't posted it anywhere public, and I'll keep it private until results are out." },
        ].map((box) => (
          <label key={box.name} className="flex cursor-pointer gap-3 text-sm text-fog">
            <input
              id={box.name === "original" ? fid("original") : undefined}
              type="checkbox"
              name={box.name}
              aria-invalid={errors.original ? true : undefined}
              onChange={() => clear("original")}
              className="mt-0.5 size-4 shrink-0 accent-[var(--color-machine)]"
            />
            <span>{box.text}</span>
          </label>
        ))}
        {errors.original && (
          <p id={`${fid("original")}-error`} className="text-sm text-danger">
            {errors.original}
          </p>
        )}
      </fieldset>

      {formError && <Notice tone="error">{formError}</Notice>}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <PrimaryButton type="submit" busy={busy} className="sm:w-auto">
          {busy ? "Submitting…" : "Submit for the gauntlet"}
        </PrimaryButton>
        <p className="text-sm text-fog">
          {used} of {max} used this round
        </p>
      </div>
    </form>
  );
}
