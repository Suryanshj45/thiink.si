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
    <section id={id} className="relative scroll-mt-20 py-16 sm:py-20">
      <div className="shell">
        <Reveal>
          <p className="eyebrow">
            <span className="font-mono font-normal text-faint">{index}</span>
            <span className="mx-2 text-faint">/</span>
            {label}
          </p>
          <h2 className="display-2 mt-5 max-w-3xl">
            {title}
          </h2>
          {intro && <p className="mt-5 max-w-2xl text-lg text-fog">{intro}</p>}
        </Reveal>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}
