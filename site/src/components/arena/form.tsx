"use client";

import { useState, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode } from "react";
import { SplitWords } from "@/components/Motion";

export const inputClass =
  "field-input w-full min-w-0 rounded-lg border border-white/15 bg-ink/60 px-4 py-3 text-base text-snow placeholder:text-faint transition focus:border-machine/60 focus:outline-2 focus:outline-offset-2 focus:outline-machine aria-[invalid=true]:border-danger/70";

export function describedBy(id: string, error?: string | null, hint?: ReactNode) {
  const ids = [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean);
  return ids.length ? ids.join(" ") : undefined;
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
      {hint ? (
        <p id={`${id}-hint`} className="text-sm text-fog">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-sm text-danger">
          {error}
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
        className="absolute inset-y-1.5 right-1.5 rounded-lg px-3 text-sm text-fog transition hover:bg-white/[0.06] hover:text-snow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-machine"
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
      className={`btn btn-primary btn-shine w-full px-6 py-3 disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
    >
      {children}
    </button>
  );
}

export function SecondaryButton({ className = "", ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={`btn btn-secondary px-5 text-sm disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
    />
  );
}

export const primaryLinkClass = "btn btn-primary btn-shine text-sm";

export const secondaryLinkClass = "btn btn-secondary text-sm";

export function Panel({ title, lead, children }: { title?: ReactNode; lead?: ReactNode; children: ReactNode }) {
  return (
    <section className="card mount-fade p-5 sm:p-7">
      {title && <h2 className="text-[1.375rem] font-semibold leading-tight tracking-tight text-snow">{title}</h2>}
      {lead && <p className="mt-2 text-fog">{lead}</p>}
      <div className={title || lead ? "mt-6" : ""}>{children}</div>
    </section>
  );
}

export function Notice({ tone, children }: { tone: "error" | "info" | "success"; children: ReactNode }) {
  const tones = {
    error: "border-danger/30 bg-danger/10 text-danger",
    info: "border-white/12 bg-white/[0.04] text-fog",
    success: "border-success/30 bg-success/10 text-success",
  };
  return (
    <div role={tone === "error" ? "alert" : "status"} className={`notice-in rounded-lg border px-4 py-3 text-sm leading-relaxed ${tones[tone]}`}>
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
    <section className="card auth-card mount-fade p-6 sm:p-8">
      <h1 className="auth-title relative text-snow">
        {typeof title === "string" ? <SplitWords parts={[{ text: title }]} /> : title}
      </h1>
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
