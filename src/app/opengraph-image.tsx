import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt =
  "Muhammad Asaad — Software Engineer, Entrepreneur & Business Development";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "#08090D",
          color: "#F5F5F5",
          fontFamily: "system-ui, -apple-system, sans-serif",
          position: "relative",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "54px",
                height: "54px",
                borderRadius: "12px",
                border: "1.5px solid #3B82F6",
                background: "#151923",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                fontWeight: 700,
              }}
            >
              MA
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "26px", fontWeight: 700 }}>
                Muhammad Asaad
              </span>
              <span style={{ fontSize: "16px", color: "#969CAA" }}>
                Lahore, Pakistan
              </span>
            </div>
          </div>

          <div
            style={{
              padding: "10px 20px",
              borderRadius: "999px",
              border: "1px solid rgba(59,130,246,0.45)",
              background: "rgba(59,130,246,0.12)",
              fontSize: "15px",
              color: "#60A5FA",
              display: "flex",
            }}
          >
            Software Engineer · Entrepreneur · BD
          </div>
        </div>

        {/* Main headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              maxWidth: "980px",
              display: "flex",
              flexWrap: "wrap",
            }}
          >
            I Build Digital Products That Move Businesses Forward.
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#969CAA",
              maxWidth: "860px",
              lineHeight: 1.4,
              display: "flex",
            }}
          >
            Combining software engineering, product thinking, and business
            development to turn real-world problems into digital solutions.
          </div>
        </div>

        {/* Footer accent */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#969CAA",
          }}
        >
          <span>Full-Stack · Android · AI · Business Ventures</span>
          <span style={{ color: "#8B5CF6" }}>Devaosis · Assertsoft</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
