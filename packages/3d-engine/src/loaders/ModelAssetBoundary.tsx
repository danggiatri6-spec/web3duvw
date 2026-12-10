import { Component, Suspense, type ErrorInfo, type ReactNode } from "react";
import { Html, useGLTF } from "@react-three/drei";
import type { ModelAssetProps } from "./ModelAsset";
import { ModelAsset } from "./ModelAsset";
import { ModelLoadingIndicator } from "./ModelLoadingIndicator";

export interface ModelAssetBoundaryProps extends ModelAssetProps {
  /** Optional in-canvas fallback shown while the asset is loading. */
  loadingFallback?: ReactNode;
  /** Optional in-canvas recovery UI shown when loading or rendering fails. */
  errorFallback?: (error: Error, retry: () => void) => ReactNode;
}

interface BoundaryProps {
  url: string;
  children: ReactNode;
  fallback?: (error: Error, retry: () => void) => ReactNode;
}

interface BoundaryState {
  error: Error | null;
  attempt: number;
}

class ModelErrorBoundary extends Component<BoundaryProps, BoundaryState> {
  state: BoundaryState = { error: null, attempt: 0 };

  static getDerivedStateFromError(error: Error): Partial<BoundaryState> {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // Keep the error visible to the host's logging/monitoring integration.
    console.error("WORLD model asset failed", { url: this.props.url, error, info });
  }

  private retry = () => {
    useGLTF.clear(this.props.url);
    this.setState((state) => ({ error: null, attempt: state.attempt + 1 }));
  };

  render() {
    if (this.state.error) {
      return this.props.fallback
        ? this.props.fallback(this.state.error, this.retry)
        : <Html center><div role="alert" style={{ padding: "10px 14px", borderRadius: 10, background: "rgba(35, 12, 12, 0.92)", color: "#ffd8d8", font: "12px/1.5 system-ui, sans-serif", textAlign: "center" }}><div>3D asset failed to load</div><button type="button" onClick={this.retry} style={{ marginTop: 8, cursor: "pointer" }}>Retry</button></div></Html>;
    }

    return <group key={this.state.attempt}>{this.props.children}</group>;
  }
}

/**
 * Convenience wrapper that provides Suspense loading UI and a recoverable
 * error boundary around a single GLTF/GLB asset.
 */
export function ModelAssetBoundary({
  loadingFallback,
  errorFallback,
  ...assetProps
}: ModelAssetBoundaryProps) {
  return (
    <ModelErrorBoundary url={assetProps.url} fallback={errorFallback}>
      <Suspense fallback={loadingFallback ?? <ModelLoadingIndicator />}>
        <ModelAsset {...assetProps} />
      </Suspense>
    </ModelErrorBoundary>
  );
}
