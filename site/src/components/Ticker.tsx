import { questions } from "@/content/site";

export function Ticker() {
  const row = [...questions, ...questions];
  return (
    <div
      role="marquee"
      aria-label="Questions we answer"
      className="relative overflow-hidden border-y border-white/8 bg-ink-2/60 py-5 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]"
    >
      <ul className="flex w-max motion-safe:animate-marquee">
        {row.map((q, i) => (
          <li
            key={i}
            aria-hidden={i >= questions.length}
            className="flex items-center gap-10 pr-10 font-serif text-2xl italic text-fog sm:text-[1.75rem]"
          >
            {q}
            <span className={`size-1.5 rounded-full ${i % 2 ? "bg-machine" : "bg-human"}`} />
          </li>
        ))}
      </ul>
    </div>
  );
}
