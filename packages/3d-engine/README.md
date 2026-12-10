# WORLD 3D Engine

A reusable React Three Fiber scene runtime.

## Public API

```tsx
import { WorldCanvas } from "@world/3d-engine";

<WorldCanvas controls environment onObjectSelect={({ id, label }) => console.log(id, label)} />;
```

## Scene graph and transforms

Use `SceneGraph` to describe a hierarchy of named objects. Each node can set
its local position, Euler rotation (radians), scale, visibility and optional
GLTF/GLB asset URL. Child transforms are relative to their parent. Keep IDs
stable and unique within a graph so editor selection remains predictable.

```tsx
import { WorldCanvas, SceneGraph } from "@world/3d-engine";
import type { SceneGraphNode } from "@world/3d-engine";

const worldNodes: SceneGraphNode[] = [
  {
    id: "creator-room",
    name: "Creator Room",
    position: [0, 0, 0],
    children: [
      {
        id: "avatar-main",
        name: "Main Avatar",
        position: [0, -1, 0],
        scale: 0.9,
        assetUrl: "https://your-cdn.example.com/assets/avatar.glb",
      },
      {
        id: "furniture-group",
        name: "Furniture",
        position: [1.5, 0, -1],
        children: [
          {
            id: "chair-01",
            name: "Chair",
            assetUrl: "https://your-cdn.example.com/assets/chair.glb",
          },
        ],
      },
    ],
  },
];

function CreatorWorld() {
  return (
    <WorldCanvas>
      <SceneGraph
        nodes={worldNodes}
        onNodeSelect={({ id, name }) => console.log("Selected", id, name)}
      />
    </WorldCanvas>
  );
}
```

- Parent transforms are inherited by descendants; child transforms are local.
- `rotation` uses radians in XYZ Euler order; `scale` accepts one number or a
  three-axis tuple.
- `visible: false` hides the node and its descendants without removing them.
- Asset nodes use the built-in loading indicator and retryable error boundary.
- Clicked assets report the nearest owning node; child handlers stop propagation,
  so selecting a child does not also select its parent. Use stable, unique IDs.
- This first version is a runtime scene description, not yet a persisted editor
  document or an undo/redo system.

## Composing custom scene objects

`WorldCanvas` accepts React Three Fiber children. They render inside the same
Canvas, camera, lighting and orbit-control context as the built-in WORLD scene.
Do not nest a second Canvas unless an isolated renderer is intentional.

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
- The progress indicator reflects drei's shared loader progress, not only one
  model instance.

## Interaction contract

- Drag to orbit around the scene; scroll/pinch to zoom.
- Click a built-in scene object to select it through `onObjectSelect`.
- Scene graph nodes report `{ id, name }` through `onNodeSelect`.
- UI state stays outside the renderer; editor tools should own selection and
  document mutations.

## Performance defaults

- Device pixel ratio is capped by the host component (default 1–1.5).
- Decorative environment can be disabled.
- Geometry uses bounded segment counts.
- Keep imported models compressed and load them progressively.

## Next engine milestones

1. Avatar rig and animation controller.
2. Interaction raycast registry and keyboard navigation.
3. Quality presets and renderer telemetry.
4. Asset cancellation and advanced streaming.
5. Editor commands, undo/redo and scene serialization versioning.
