import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function Section({
  id,
  index,
  label,
  title,
  intro,
  children,
}: {
  id: string;
  index: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className="relative scroll-mt-20 py-20 sm:py-24">
      <div className="shell">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-fog">
            <span className="text-white/35">{index}</span>
            <span className="mx-2 text-white/20">/</span>
            {label}
          </p>
          <h2 className="display-2 mt-5 max-w-3xl">
            {title}
          </h2>
          {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-fog text-pretty">{intro}</p>}
        </Reveal>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}
