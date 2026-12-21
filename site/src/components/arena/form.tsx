"use client";

import { useState, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode } from "react";

export const inputClass =
  "w-full min-w-0 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-base text-snow placeholder:text-white/35 transition focus:border-white/40 focus:outline-none aria-[invalid=true]:border-rose-400/70";

export function describedBy(id: string, error?: string | null, hint?: ReactNode) {
  return error ? `${id}-error` : hint ? `${id}-hint` : undefined;
}

export function Field({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string;
  label: ReactNode;
  hint?: ReactNode;
  error?: string | null;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-medium text-snow">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-sm text-rose-300">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-sm text-fog">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function PasswordInput(props: Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "className">) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="relative">
      <input {...props} type={visible ? "text" : "password"} className={`${inputClass} pr-20`} />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-pressed={visible}
        aria-controls={props.id}
        className="absolute inset-y-1.5 right-1.5 rounded-lg px-3 text-sm text-fog transition hover:bg-white/[0.06] hover:text-snow"
      >
        {visible ? "Hide" : "Show"}
      </button>
    </div>
  );
}

export function PrimaryButton({
  busy,
  children,
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { busy?: boolean }) {
  return (
    <button
      {...props}
      disabled={busy || props.disabled}
      aria-busy={busy || undefined}
      className={`w-full rounded-full bg-snow px-6 py-3 font-medium text-ink transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
    >
      {children}
    </button>
  );
}

export function SecondaryButton({ className = "", ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={`rounded-full border border-white/15 px-5 py-2.5 text-sm text-snow transition hover:border-white/35 disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
    />
  );
}

export const primaryLinkClass =
  "inline-flex min-h-11 items-center justify-center rounded-full bg-snow px-5 py-2.5 text-sm font-medium text-ink transition hover:bg-white";

export const secondaryLinkClass =
  "inline-flex min-h-11 items-center justify-center rounded-full border border-white/15 px-5 py-2.5 text-sm text-snow transition hover:border-white/35";

export function Panel({ title, lead, children }: { title?: ReactNode; lead?: ReactNode; children: ReactNode }) {
  return (
    <section className="rounded-3xl border border-white/10 bg-ink-2/80 p-5 sm:p-7">
      {title && <h2 className="font-serif text-3xl leading-tight text-snow">{title}</h2>}
      {lead && <p className="mt-2 text-fog">{lead}</p>}
      <div className={title || lead ? "mt-6" : ""}>{children}</div>
    </section>
  );
}

export function Notice({ tone, children }: { tone: "error" | "info" | "success"; children: ReactNode }) {
  const tones = {
    error: "border-rose-400/30 bg-rose-400/10 text-rose-100",
    info: "border-white/12 bg-white/[0.04] text-fog",
    success: "border-emerald-400/30 bg-emerald-400/10 text-emerald-100",
  };
  return (
    <div role={tone === "error" ? "alert" : "status"} className={`rounded-xl border px-4 py-3 text-sm ${tones[tone]}`}>
      {children}
    </div>
  );
}

export function AuthCard({
  title,
  lead,
  children,
  footer,
}: {
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <section className="rounded-3xl border border-white/10 bg-ink-2/80 p-6 sm:p-8">
      <h1 className="font-serif text-4xl leading-tight text-snow">{title}</h1>
      {lead && <p className="mt-2 text-fog">{lead}</p>}
      {children && <div className="mt-8">{children}</div>}
      {footer && <div className="mt-8 border-t border-white/8 pt-6 text-sm text-fog">{footer}</div>}
    </section>
  );
}

/** Shimmer-free skeleton rows for contest panels (reduced-motion safe). */
export function Skeleton({ rows = 4, label = "Loading…" }: { rows?: number; label?: string }) {
  return (
    <div role="status" aria-label={label} className="space-y-2">
      {Array.from({ length: rows }, (_, i) => (
        <div
          key={i}
          aria-hidden
          className="h-4 rounded-sm bg-white/[0.06] motion-safe:animate-pulse"
          style={{ width: `${92 - i * 11}%` }}
        />
      ))}
      <span className="sr-only">{label}</span>
    </div>
  );
}

export function Loading({ label = "Loading…" }: { label?: string }) {
  return (
    <p role="status" className="flex items-center gap-3 text-sm text-fog">
      <span className="size-2 animate-pulse-dot rounded-full bg-machine" />
      {label}
    </p>
  );
}
