import { ImageResponse } from "next/og";

export const alt = "Design The Thought — AI, Code, Technology & Creativity";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "space-between",
          backgroundColor: "#FFFFFF",
          padding: "76px 80px",
          fontFamily: "system-ui, -apple-system, sans-serif",
          border: "1px solid #E2E8F0",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
          }}
        >
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "10px",
              backgroundColor: "#2563EB",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#FFFFFF",
              fontSize: "18px",
              fontWeight: 700,
            }}
          >
            DT
          </div>
          <div
            style={{
              color: "#0F172A",
              fontSize: "26px",
              fontWeight: 700,
              letterSpacing: "-0.4px",
            }}
          >
            Design The Thought
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            maxWidth: "960px",
          }}
        >
          <div
            style={{
              color: "#2563EB",
              fontSize: "18px",
              fontWeight: 700,
              letterSpacing: "2px",
              textTransform: "uppercase",
            }}
          >
            AI, Code, Technology & Creativity
          </div>
          <div
            style={{
              color: "#0F172A",
              fontSize: "56px",
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: "-1.5px",
            }}
          >
            Turn your ideas into something real.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            borderTop: "1px solid #E2E8F0",
            paddingTop: "26px",
            color: "#475569",
            fontSize: "20px",
          }}
        >
          <div>AI Hub · Build & Code · Tech Explained · Free Tools · Design Studio</div>
          <div style={{ color: "#2563EB", fontWeight: 700 }}>designthethought.com</div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
