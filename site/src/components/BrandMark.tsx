const HUMAN = "#ffb547";
const MACHINE = "#5ee7ff";

/** Two glowing "i" glyphs. Inline styles only, so it also renders inside next/og ImageResponse. */
export function BrandMark({ unit, square = false }: { unit: number; square?: boolean }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: unit * 0.8,
        background: "#05060a",
        borderRadius: square ? 0 : unit * 1.6,
      }}
    >
      {[HUMAN, MACHINE].map((color) => (
        <div
          key={color}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: unit * 0.6,
          }}
        >
          <div
            style={{
              width: unit * 1.2,
              height: unit * 1.2,
              borderRadius: unit,
              background: color,
              boxShadow: `0 0 ${unit}px ${color}`,
            }}
          />
          <div
            style={{
              width: unit,
              height: unit * 2.6,
              borderRadius: unit * 0.5,
              background: color,
            }}
          />
        </div>
      ))}
    </div>
  );
}
