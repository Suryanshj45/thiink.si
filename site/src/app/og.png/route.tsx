import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#0a0b0e",
          backgroundImage:
            "radial-gradient(circle at 18% 30%, rgba(255,181,71,0.30), transparent 42%), radial-gradient(circle at 82% 72%, rgba(94,231,255,0.26), transparent 42%)",
          color: "#f3f1ec",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 6, color: "#b9bdc9" }}>
          CODEFORCES FOR ML
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 176, fontWeight: 700, letterSpacing: -8, lineHeight: 1 }}>
            <span>th</span>
            <span style={{ color: "#f0a35e" }}>i</span>
            <span style={{ color: "#67cfe3" }}>i</span>
            <span>nk</span>
            <span style={{ color: "#b9bdc9", fontWeight: 400 }}>.si</span>
          </div>
          <div style={{ display: "flex", fontSize: 60, marginTop: 28 }}>Learn ML the contest way.</div>
        </div>
        <div style={{ display: "flex", gap: 20, fontSize: 28, color: "#b9bdc9" }}>
          <span>Rated ML rounds</span>
          <span style={{ color: "#f0a35e" }}>●</span>
          <span>Teaching editorials</span>
          <span style={{ color: "#67cfe3" }}>●</span>
          <span>Topic mastery</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
