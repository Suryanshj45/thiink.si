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
          background: "#05060a",
          backgroundImage:
            "radial-gradient(circle at 18% 30%, rgba(255,181,71,0.30), transparent 42%), radial-gradient(circle at 82% 72%, rgba(94,231,255,0.26), transparent 42%)",
          color: "#eef0f6",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 6, color: "#a3a9ba" }}>
          CODEFORCES FOR ML
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 176, fontWeight: 700, letterSpacing: -8, lineHeight: 1 }}>
            <span>th</span>
            <span style={{ color: "#ffb547" }}>i</span>
            <span style={{ color: "#5ee7ff" }}>i</span>
            <span>nk</span>
            <span style={{ color: "#a3a9ba", fontWeight: 400 }}>.si</span>
          </div>
          <div style={{ display: "flex", fontSize: 60, marginTop: 28 }}>Learn ML the contest way.</div>
        </div>
        <div style={{ display: "flex", gap: 20, fontSize: 28, color: "#a3a9ba" }}>
          <span>Rated ML rounds</span>
          <span style={{ color: "#ffb547" }}>●</span>
          <span>Teaching editorials</span>
          <span style={{ color: "#5ee7ff" }}>●</span>
          <span>Topic mastery</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
