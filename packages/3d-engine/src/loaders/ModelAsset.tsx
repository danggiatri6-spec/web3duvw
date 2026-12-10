import { useEffect, useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import type { Object3D } from "three";

export interface ModelAssetProps {
  /** Public or signed URL pointing to a .gltf or .glb asset. */
  url: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number | [number, number, number];
  castShadow?: boolean;
  receiveShadow?: boolean;
  /** Fires after the asset has loaded and its scene has been mounted. */
  onLoaded?: (model: Object3D) => void;
}

/**
 * Loads a GLTF/GLB asset through drei's Suspense-aware cache.
 *
 * Place this component beneath a React.Suspense boundary. Loading errors are
 * thrown by useGLTF and should be handled by the host's React error boundary.
 */
export function ModelAsset({
  url,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  castShadow = true,
  receiveShadow = true,
  onLoaded,
}: ModelAssetProps) {
  const { scene } = useGLTF(url);
  // Clone the cached scene so the same asset can be mounted more than once.
  const model = useMemo(() => scene.clone(true), [scene]);

  useEffect(() => {
    onLoaded?.(model);
  }, [model, onLoaded]);

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <primitive
        object={model}
        castShadow={castShadow}
        receiveShadow={receiveShadow}
        dispose={null}
      />
    </group>
  );
}

/** Warm the drei GLTF cache before rendering ModelAsset. */
export function preloadModel(url: string): void {
  useGLTF.preload(url);
}
