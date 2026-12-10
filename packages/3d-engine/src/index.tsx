import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { WorldScene } from "./WorldScene";
import type { WorldCanvasProps } from "./types";

export type { WorldCanvasProps, WorldObjectId, WorldObjectSelection } from "./types";
export { ProximityTrigger } from "./interaction/ProximityTrigger";
export { aabbFromCenter, containsPoint, intersectsAabb } from "./collision/bounds";
export type { Aabb, Vec3Tuple } from "./collision/bounds";
export type { ProximityTriggerProps } from "./interaction/ProximityTrigger";
export { WorldScene } from "./WorldScene";
export { ModelAsset, ModelAssetBoundary, preloadModel, ModelLoadingIndicator } from "./loaders";
export type { ModelAssetProps, ModelAssetBoundaryProps, ModelLoadingIndicatorProps } from "./loaders";
export { SceneGraph } from "./scene-graph";
export type { SceneGraphNode, SceneGraphProps, SceneNodeSelection, SceneScale, SceneTransform } from "./scene-graph";
export { Avatar, AvatarController, preloadAvatar } from "./avatar";
export type { AvatarAnimationChange, AvatarAnimationState, AvatarControllerProps, AvatarProps, AvatarRigInfo } from "./avatar";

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
        <WorldScene controls={controls} environment={environment} background={background} onObjectSelect={onObjectSelect} />
        {children}
      </Suspense>
    </Canvas>
  );
}
