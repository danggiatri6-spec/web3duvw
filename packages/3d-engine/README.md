# WORLD 3D Engine

Reusable React Three Fiber scene runtime for desktop-first WORLD spaces.

## Avatar runtime and controls

```tsx
import { WorldCanvas, AvatarController } from "@world/3d-engine";

<WorldCanvas controls={false}>
  <AvatarController
    url="/assets/character.glb"
    cameraFollow
    movementBounds={{ minX: -8, maxX: 8, minZ: -8, maxZ: 8 }}
  />
</WorldCanvas>;
```

WASD or arrow keys move; Shift runs. Diagonal movement is normalized and
frame-delta based. Optional camera follow uses a smoothed offset; disable
OrbitControls when camera follow owns the camera. Optional rectangular movement
bounds clamp the avatar's X/Z position. These bounds are not collision physics
and do not account for obstacles, slopes or model dimensions. Input listeners
are removed on unmount/disable and pressed keys clear on window blur. Animation
state updates only when the state changes.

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
