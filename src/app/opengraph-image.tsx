import { ImageResponse } from "next/og";

export const alt = "Design The Thought — Warm Blue Digital Publication";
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
          backgroundColor: "#F4F9FD",
          padding: "76px 80px",
          fontFamily: "system-ui, -apple-system, sans-serif",
          border: "1px solid #DCE8F1",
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
              borderRadius: "8px",
              backgroundColor: "#283D50",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#F4F9FD",
              fontSize: "18px",
              fontWeight: 700,
            }}
          >
            DT
          </div>
          <div
            style={{
              color: "#283D50",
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
              color: "#527D9D",
              fontSize: "18px",
              fontWeight: 700,
              letterSpacing: "2px",
              textTransform: "uppercase",
            }}
          >
            Independent Technology Publication
          </div>
          <div
            style={{
              color: "#283D50",
              fontSize: "56px",
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: "-1.5px",
            }}
          >
            From an idea to something that actually works.
          </div>
          <div
            style={{
              color: "#687A89",
              fontSize: "24px",
              fontWeight: 400,
              lineHeight: 1.45,
            }}
          >
            AI, Code, Technology &amp; Creativity — practical guides, explained tech, free developer tools, and design workflows.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            borderTop: "1px solid #DCE8F1",
            paddingTop: "28px",
            color: "#687A89",
            fontSize: "18px",
            fontWeight: 600,
          }}
        >
          <div>designthethought.com</div>
          <div style={{ display: "flex", gap: "16px" }}>
            <span>Home</span>
            <span>·</span>
            <span>AI Hub</span>
            <span>·</span>
            <span>Tech Articles</span>
            <span>·</span>
            <span>My Journey</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
