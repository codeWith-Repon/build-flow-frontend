import { ImageResponse } from "next/og";

export const alt = "BuildFlow — Ship work, not status meetings.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          background:
            "linear-gradient(135deg, #0B0B0F 0%, #15151B 60%, #1B1B23 100%)",
          color: "#F4F4F5",
          fontFamily: '"Inter", system-ui, sans-serif',
          position: "relative",
        }}
      >
        {/* Glow */}
        <div
          style={{
            position: "absolute",
            top: -200,
            right: -160,
            width: 700,
            height: 700,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, #4F46E5 0%, transparent 60%)",
            opacity: 0.45,
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -200,
            left: -160,
            width: 600,
            height: 600,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, #06B6D4 0%, transparent 60%)",
            opacity: 0.35,
          }}
        />

        {/* Wordmark */}
        <div
          style={{ display: "flex", alignItems: "center", gap: 16}}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "linear-gradient(135deg, #4F46E5, #06B6D4)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg viewBox="0 0 32 32" width="36" height="36">
              <path d="M11 9.5 L8 9.5 L8 22.5 L11 22.5" stroke="white" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M17 11 L23.5 16 L17 21" stroke="white" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <span
            style={{
              fontSize: 36,
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            BuildFlow
          </span>
        </div>

        {/* Tagline */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 940 }}>
          <div
            style={{
              fontSize: 78,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: "#FFFFFF",
            }}
          >
            Ship work, not status meetings.
          </div>
          <div
            style={{
              fontSize: 26,
              color: "#A1A1AA",
              maxWidth: 880,
            }}
          >
            The calm project workspace for modern teams.
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            color: "#A1A1AA",
            fontSize: 22,
          }}
        >
          <span>buildflow.io</span>
          <span style={{ display: "flex", gap: 18 }}>
            <span>Workspaces</span>
            <span>·</span>
            <span>Sprints</span>
            <span>·</span>
            <span>AI insights</span>
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
