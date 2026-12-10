# WORLD 3D Engine

Reusable React Three Fiber scene runtime for desktop-first WORLD spaces.

## Avatar runtime and controls

```tsx
import { WorldCanvas, AvatarController } from "@world/3d-engine";

<WorldCanvas>
  <AvatarController url="/assets/character.glb" />
</WorldCanvas>;
```

WASD or arrow keys move the avatar; Shift selects the run state. Movement is
frame-delta based and normalized diagonally. The controller listens only while
enabled and clears pressed keys on blur/unmount. It is a lightweight kinematic
controller, not a collision or physics system. Movement bounds, camera-relative
input, touch controls and network synchronization are future work.

The Avatar component loads a skinned GLTF/GLB model and plays matching named
clips when available: idle/stand/standing, walk/walking, and run/running/jog.
Missing clips are reported as `activeClip: null`. `onRigReady` reports bone
and clip names for future equipment sockets. Animation clips must be embedded
in the source model.

## Scene graph and transforms

Use `SceneGraph` to describe named object hierarchies. Nodes support local
position, Euler rotation in radians, scale, visibility, optional GLTF/GLB URL
and children. Parent transforms are inherited. IDs must be stable and unique.
Child selection stops propagation and reports the nearest owning node.

## Model assets

Use `ModelAssetBoundary` for progress and retry UI, or `ModelAsset` when
you own Suspense and error handling. `preloadModel(url)` warms the GLTF cache.
Imported scenes are cloned per mounted instance.

## Composition and performance

`WorldCanvas` accepts React Three Fiber children in the same renderer,
camera and lighting context. Default DPR is capped at 1.5. Keep imported models
compressed and load them progressively.
