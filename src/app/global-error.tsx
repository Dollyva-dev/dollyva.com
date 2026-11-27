"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error("Critical global error:", error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#ffffff",
          color: "#09090b",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
          padding: "24px",
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontSize: "12px",
            fontWeight: 600,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "#71717a",
            margin: 0,
          }}
        >
          Dollyva
        </p>
        <h1
          style={{
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            fontWeight: 600,
            letterSpacing: "-0.04em",
            marginTop: "16px",
            marginBottom: "16px",
          }}
        >
          Something went wrong.
        </h1>
        <p
          style={{
            maxWidth: "420px",
            color: "#52525b",
            lineHeight: 1.6,
            marginBottom: "32px",
          }}
        >
          An unexpected error interrupted this page. You can retry below or
          return to the homepage.
        </p>
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center" }}>
          <button
            type="button"
            onClick={() => retry()}
            style={{
              backgroundColor: "#09090b",
              color: "#ffffff",
              border: "1px solid #09090b",
              borderRadius: "9999px",
              padding: "14px 28px",
              fontSize: "13px",
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              cursor: "pointer",
            }}
          >
            Try Again
          </button>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a
            href="/"
            style={{
              backgroundColor: "#ffffff",
              color: "#09090b",
              border: "1px solid #d4d4d8",
              borderRadius: "9999px",
              padding: "14px 28px",
              fontSize: "13px",
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              textDecoration: "none",
            }}
          >
            Return Home
          </a>
        </div>
      </body>
    </html>
  );
}
