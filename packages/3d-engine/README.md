# WORLD 3D Engine

A reusable React Three Fiber scene runtime.

## Public API

```tsx
import { WorldCanvas } from "@world/3d-engine";

<WorldCanvas
  controls
  environment
  onObjectSelect={({ id, label }) => console.log(id, label)}
/>
```

## Loading external 3D assets

Use `ModelAsset` directly when you want to own the surrounding Suspense and
error boundaries. For a ready-made loading and recovery experience, use
`ModelAssetBoundary`; it shows progress while loading and a retry UI on failure.
The retry action clears the failed URL from drei's GLTF cache before remounting.

```tsx
import { Suspense } from "react";
import {
  ModelAsset,
  ModelAssetBoundary,
  ModelLoadingIndicator,
  preloadModel,
} from "@world/3d-engine";

const assetUrl = "https://your-cdn.example.com/assets/scene.glb";
preloadModel(assetUrl);

function AssetPreview() {
  return (
    <Canvas>
      <ModelAssetBoundary
        url={assetUrl}
        position={[0, -1, 0]}
        scale={1.2}
        onLoaded={(model) => console.info("Loaded model", model.name)}
      />
    </Canvas>
  );
}
```

- Supports GLTF and GLB URLs handled by drei's `useGLTF`.
- Each mounted instance clones the cached scene graph, allowing an asset URL
  to be reused in multiple places.
- Use `preloadModel(url)` to warm the loader cache before a scene is shown.
- Loading errors are thrown by `useGLTF`; provide a host-level React error
  boundary for a recovery UI. The loader does not silently swallow failures.
- The progress indicator reflects drei's shared loader progress, not only one
  model instance. Provide a fallback of your choice if you prefer custom UI.

## Interaction contract

- Drag to orbit around the scene.
- Scroll/pinch to zoom within a bounded camera distance.
- Click a scene object to select it.
- Selection is reported through `onObjectSelect`; UI state stays outside the renderer.

## Performance defaults

- Device pixel ratio is capped by the host component (default 1–1.5).
- Decorative environment can be disabled.
- Geometry uses bounded segment counts.
- Keep imported models compressed and load them progressively in later milestones.

## Next engine milestones

1. GLTF/GLB asset loader with progress, failure and cancellation states.
2. Scene graph and transform model.
3. Avatar rig and animation controller.
4. Interaction raycast registry and keyboard navigation.
5. Quality presets and renderer telemetry.
