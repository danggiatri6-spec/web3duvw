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
