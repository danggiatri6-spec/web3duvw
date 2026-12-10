# WORLD 3D Engine

A reusable React Three Fiber scene runtime.

## Public API

```tsx
import { WorldCanvas } from "@world/3d-engine";

<WorldCanvas
  controls
  environment
  onObjectSelect={({ id, label }) => console.log(id, label)}
/>;
```

## Composing custom scene objects

`WorldCanvas` accepts React Three Fiber children. They render inside the same
Canvas, camera, lighting and orbit-control context as the built-in WORLD scene.
This is the preferred integration point for creator assets and avatars; do not
nest a second Canvas unless an isolated renderer is intentional.

```tsx
import { WorldCanvas, ModelAssetBoundary } from "@world/3d-engine";

const avatarUrl = "https://your-cdn.example.com/assets/avatar.glb";

function WorldPreview() {
  return (
    <WorldCanvas environment>
      <ModelAssetBoundary
        url={avatarUrl}
        position={[0, -1, 1.4]}
        scale={0.8}
      />
    </WorldCanvas>
  );
}
```

## Loading external 3D assets

Use `ModelAsset` directly when you want to own the surrounding Suspense and
error boundaries. For a ready-made loading and recovery experience, use
`ModelAssetBoundary`; it shows progress while loading and a retry UI on failure.
The retry action clears the failed URL from drei's GLTF cache before remounting.

```tsx
import { ModelAssetBoundary, preloadModel } from "@world/3d-engine";

const assetUrl = "https://your-cdn.example.com/assets/scene.glb";
preloadModel(assetUrl);

function AssetPreview() {
  return (
    <WorldCanvas>
      <ModelAssetBoundary
        url={assetUrl}
        position={[0, -1, 0]}
        scale={1.2}
        onLoaded={(model) => console.info("Loaded model", model.name)}
      />
    </WorldCanvas>
  );
}
```

- Supports GLTF and GLB URLs handled by drei's `useGLTF`.
- Each mounted instance clones the cached scene graph, allowing an asset URL
  to be reused in multiple places.
- Use `preloadModel(url)` to warm the loader cache before a scene is shown.
- `ModelAssetBoundary` catches model load/render errors inside the Canvas and
  offers a retry action that clears the failed URL from drei's cache.
- `ModelAsset` remains available when the host wants to provide its own
  Suspense and error-boundary behavior.
- The progress indicator reflects drei's shared loader progress, not only one
  model instance. Provide a fallback of your choice if you prefer custom UI.

## Interaction contract

- Drag to orbit around the scene.
- Scroll/pinch to zoom within a bounded camera distance.
- Click a built-in scene object to select it.
- Selection is reported through `onObjectSelect`; UI state stays outside the renderer.
- Custom children share the scene renderer; their own interaction handlers remain
  the responsibility of the composing feature.

## Performance defaults

- Device pixel ratio is capped by the host component (default 1–1.5).
- Decorative environment can be disabled.
- Geometry uses bounded segment counts.
- Keep imported models compressed and load them progressively in later milestones.

## Next engine milestones

1. Scene graph and transform model.
2. Avatar rig and animation controller.
3. Interaction raycast registry and keyboard navigation.
4. Quality presets and renderer telemetry.
5. Asset cancellation and advanced streaming.
