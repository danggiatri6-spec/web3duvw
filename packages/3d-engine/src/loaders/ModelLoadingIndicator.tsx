import { Html, useProgress } from "@react-three/drei";

export interface ModelLoadingIndicatorProps {
  /** Hide the indicator once all tracked assets have finished loading. */
  hideWhenComplete?: boolean;
}

/** Optional in-canvas progress UI for assets tracked by drei's useProgress. */
export function ModelLoadingIndicator({
  hideWhenComplete = true,
}: ModelLoadingIndicatorProps) {
  const { active, progress, item } = useProgress();

  if (hideWhenComplete && !active) return null;

  return (
    <Html center>
      <div
        role="status"
        aria-live="polite"
        style={{
          minWidth: 150,
          padding: "10px 14px",
          border: "1px solid rgba(143, 255, 211, 0.25)",
          borderRadius: 10,
          background: "rgba(8, 16, 14, 0.88)",
          color: "#d9fff0",
          font: "12px/1.5 system-ui, sans-serif",
          textAlign: "center",
          backdropFilter: "blur(8px)",
        }}
      >
        <div>Loading 3D asset · {Math.round(progress)}%</div>
        <div
          style={{
            height: 3,
            marginTop: 7,
            overflow: "hidden",
            borderRadius: 99,
            background: "rgba(255,255,255,0.14)",
          }}
        >
          <div
            style={{
              width: `${Math.min(100, Math.max(0, progress))}%`,
              height: "100%",
              background: "#8fffd3",
              transition: "width 160ms ease",
            }}
          />
        </div>
        {item ? (
          <div style={{ marginTop: 5, opacity: 0.65, overflowWrap: "anywhere" }}>
            {item.split("/").pop()}
          </div>
        ) : null}
      </div>
    </Html>
  );
}
