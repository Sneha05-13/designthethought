import { ImageResponse } from "next/og";

export const alt = "Design The Thought — Creative Technology & Digital Publication";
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
          backgroundColor: "#F7F8FA",
          padding: "76px 80px",
          fontFamily: "system-ui, -apple-system, sans-serif",
          border: "1px solid #DFE3EE",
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
              borderRadius: "9999px",
              backgroundColor: "#161822",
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
              color: "#161822",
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
              color: "#2B4EFF",
              fontSize: "18px",
              fontWeight: 700,
              letterSpacing: "2px",
              textTransform: "uppercase",
            }}
          >
            Creative Technology &amp; Digital Publication
          </div>
          <div
            style={{
              color: "#161822",
              fontSize: "62px",
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: "-1.5px",
            }}
          >
            Think. Build. Stay Curious.
          </div>
          <div
            style={{
              color: "#5E6270",
              fontSize: "24px",
              fontWeight: 400,
              lineHeight: 1.45,
            }}
          >
            Explore artificial intelligence, technology essays, startup strategy, study guides, and real builder journals.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            borderTop: "1px solid #DFE3EE",
            paddingTop: "28px",
            color: "#5E6270",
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
