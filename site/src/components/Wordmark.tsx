export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-sans font-semibold tracking-[-0.045em] ${className}`}>
      <span className="sr-only">thiink.si</span>
      <span aria-hidden="true">
        th
        <span className="text-human [text-shadow:0_0_18px_rgb(255_181_71/0.65)]">i</span>
        <span className="text-machine [text-shadow:0_0_18px_rgb(94_231_255/0.65)]">i</span>
        nk
        <span className="font-normal text-fog">.si</span>
      </span>
    </span>
  );
}
