import { ImageResponse } from "next/og";

export const alt = "Design The Thought — Stay Curious. Discover More.";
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
          backgroundColor: "#F8F7F3",
          padding: "76px 80px",
          fontFamily: "system-ui, -apple-system, sans-serif",
          border: "1px solid #E7E3DB",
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
              borderRadius: "4px",
              backgroundColor: "#252522",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#F8F7F3",
              fontSize: "18px",
              fontWeight: 600,
            }}
          >
            DT
          </div>
          <div
            style={{
              color: "#252522",
              fontSize: "26px",
              fontWeight: 600,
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
              color: "#C87550",
              fontSize: "18px",
              fontWeight: 600,
              letterSpacing: "2px",
              textTransform: "uppercase",
            }}
          >
            Knowledge &amp; Discovery Publication
          </div>
          <div
            style={{
              color: "#252522",
              fontSize: "62px",
              fontWeight: 600,
              lineHeight: 1.1,
              letterSpacing: "-1.5px",
            }}
          >
            Stay Curious. Discover More.
          </div>
          <div
            style={{
              color: "#77746D",
              fontSize: "24px",
              fontWeight: 400,
              lineHeight: 1.45,
            }}
          >
            Explore technology, uncover fascinating facts about our world and discover ideas that make you think differently.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            borderTop: "1px solid #E7E3DB",
            paddingTop: "28px",
            color: "#77746D",
            fontSize: "18px",
            fontWeight: 500,
          }}
        >
          <div>designthethought.com</div>
          <div style={{ display: "flex", gap: "20px" }}>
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
