"use client";

import React, { useEffect } from "react";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  retry?: () => void;
  reset?: () => void;
}

export default function GlobalError({ error, retry, reset }: GlobalErrorProps) {
  useEffect(() => {
    console.error("Global error boundary caught:", error);
  }, [error]);

  const handleRetry = () => {
    if (typeof retry === "function") {
      retry();
    } else if (typeof reset === "function") {
      reset();
    } else {
      window.location.reload();
    }
  };

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#F4F9FD",
          color: "#283D50",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          padding: "24px",
        }}
      >
        <title>Temporary Error | Design The Thought</title>
        <div
          style={{
            maxWidth: "480px",
            width: "100%",
            backgroundColor: "#FFFFFF",
            border: "1px solid #DCE8F1",
            borderRadius: "8px",
            padding: "32px",
            textAlign: "center",
          }}
        >
          <p
            style={{
              margin: "0 0 12px",
              fontSize: "11px",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              fontWeight: 700,
              color: "#527D9D",
            }}
          >
            Design The Thought
          </p>
          <h1 style={{ margin: "0 0 12px", fontSize: "24px", fontWeight: 700 }}>
            Something went wrong loading this page
          </h1>
          <p style={{ margin: "0 0 20px", fontSize: "15px", lineHeight: 1.6, color: "#687A89" }}>
            Please try again or reload the page to load the latest application version.
          </p>
          {error.digest && (
            <p style={{ margin: "0 0 20px", fontSize: "12px", fontFamily: "monospace", color: "#687A89" }}>
              Error reference: {error.digest}
            </p>
          )}
          <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
            <button
              type="button"
              onClick={handleRetry}
              style={{
                padding: "10px 20px",
                borderRadius: "9999px",
                border: "none",
                backgroundColor: "#283D50",
                color: "#FFFFFF",
                fontSize: "14px",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Try Again
            </button>
            <button
              type="button"
              onClick={() => window.location.reload()}
              style={{
                padding: "10px 20px",
                borderRadius: "9999px",
                border: "1px solid #DCE8F1",
                backgroundColor: "#F4F9FD",
                color: "#283D50",
                fontSize: "14px",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Reload Page
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
