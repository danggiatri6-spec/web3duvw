# WORLD 3D Engine

A reusable React Three Fiber scene runtime.

## Public API

```tsx
import { WorldCanvas, Avatar } from "@world/3d-engine";

<WorldCanvas>
  <Avatar url="/assets/avatar.glb" animationState="idle" />
</WorldCanvas>;
```

## Avatar runtime

`Avatar` loads a GLTF/GLB character, clones its skinned scene for safe reuse,
reports discovered bone and animation names, and plays a matching animation
when one exists. The built-in state aliases are:

- `idle`: idle, stand, standing
- `walk`: walk, walking
- `run`: run, running, jog

Missing clips are reported as `activeClip: null`; the component does not
pretend an animation played. Use `onRigReady` to discover bones for future
equipment sockets and `onAnimationChange` to synchronize UI state.

```tsx
<WorldCanvas>
  <Avatar
    url="/assets/character.glb"
    animationState="walk"
    position={[0, 0, 0]}
    onRigReady={({ boneNames, animationClips }) =>
      console.info("Rig", boneNames, animationClips)
    }
    onAnimationChange={({ requested, activeClip }) =>
      console.info("Animation", requested, activeClip)
    }
  />
</WorldCanvas>
```

The first iteration exposes rig metadata only. It does not yet provide
locomotion physics, retargeting, IK, clothing attachment or a persistent avatar
editor. Animation clips must be included in the source GLTF/GLB.

## Scene graph and transforms

Use `SceneGraph` to describe named object hierarchies. Each node supports
local position, Euler rotation (radians), scale, visibility, optional GLTF/GLB
asset URL and children. Parent transforms are inherited; `visible: false`
hides a complete subtree. IDs must be stable and unique within a graph.
Child selection stops propagation and reports the nearest owning node.

## Model assets

Use `ModelAssetBoundary` for progress and retry UI, or `ModelAsset` when
you own Suspense and error handling. `preloadModel(url)` warms the GLTF cache.
Imported scenes are cloned per mounted instance.

## Composition and performance

`WorldCanvas` accepts React Three Fiber children in the same renderer,
camera and lighting context. The default device pixel ratio is capped at 1.5;
disable decorative environment where performance requires it. Keep imported
models compressed and load them progressively.
