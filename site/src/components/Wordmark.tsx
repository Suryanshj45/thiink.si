export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-sans font-semibold tracking-[-0.045em] ${className}`}>
      <span className="sr-only">thiink.si</span>
      <span aria-hidden="true">
        th
        <span className="text-human">i</span>
        <span className="text-machine">i</span>
        nk
        <span className="font-normal text-fog">.si</span>
      </span>
    </span>
  );
}
