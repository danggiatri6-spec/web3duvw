import { Suspense, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import { WorldScene } from "./WorldScene";
import type { WorldCanvasProps } from "./types";

export type { WorldCanvasProps, WorldObjectId, WorldObjectSelection } from "./types";
export { WorldScene } from "./WorldScene";
export { ModelAsset, ModelAssetBoundary, preloadModel, ModelLoadingIndicator } from "./loaders";
export type { ModelAssetProps, ModelAssetBoundaryProps, ModelLoadingIndicatorProps } from "./loaders";
export { SceneGraph } from "./scene-graph";
export type { SceneGraphNode, SceneGraphProps, SceneNodeSelection, SceneScale, SceneTransform } from "./scene-graph";

/**
 * Reusable WORLD scene surface. Additional children share the same renderer,
 * camera, lights and controls, so external assets can be composed in-world.
 */
export function WorldCanvas({
  background = "#111916",
  controls = true,
  dpr = [1, 1.5],
  environment = true,
  onObjectSelect,
  children,
}: WorldCanvasProps) {
  return (
    <Canvas
      camera={{ position: [0, 0.2, 5.4], fov: 42, near: 0.1, far: 100 }}
      dpr={dpr}
      gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
    >
      <Suspense fallback={null}>
        <WorldScene
          controls={controls}
          environment={environment}
          background={background}
          onObjectSelect={onObjectSelect}
        />
        {children}
      </Suspense>
    </Canvas>
  );
}
