import { useEffect, useMemo, useRef } from "react";
import { useAnimations, useGLTF } from "@react-three/drei";
import type { Group, Object3D } from "three";
import { clone as cloneSkeleton } from "three/examples/jsm/utils/SkeletonUtils.js";
import type { AvatarAnimationState, AvatarProps, AvatarRigInfo } from "./types";

const STATE_ALIASES: Record<AvatarAnimationState, string[]> = {
  idle: ["idle", "stand", "standing"],
  walk: ["walk", "walking"],
  run: ["run", "running", "jog"],
};

function inspectRig(root: Object3D, animationClips: string[]): AvatarRigInfo {
  const boneNames: string[] = [];
  root.traverse((object) => {
    if (object.type === "Bone" && object.name) boneNames.push(object.name);
  });
  return { boneNames, animationClips };
}

function resolveClip(state: AvatarAnimationState, names: string[]) {
  const aliases = STATE_ALIASES[state];
  return names.find((name) => aliases.includes(name.toLowerCase())) ?? null;
}

/** Loads a skinned GLTF avatar and plays a matching named animation when present. */
export function Avatar({
  url,
  animationState = "idle",
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  onRigReady,
  onAnimationChange,
}: AvatarProps) {
  const group = useRef<Group>(null);
  const gltf = useGLTF(url);
  const model = useMemo(() => cloneSkeleton(gltf.scene), [gltf.scene]);
  const { actions, names } = useAnimations(gltf.animations, group);

  const rig = useMemo(() => inspectRig(model, names), [model, names]);
  useEffect(() => {
    onRigReady?.(rig);
  }, [onRigReady, rig]);

  useEffect(() => {
    const clipName = resolveClip(animationState, names);
    const action = clipName ? actions[clipName] : undefined;
    action?.reset().fadeIn(0.2).play();
    onAnimationChange?.({ requested: animationState, activeClip: action ? clipName : null });
    return () => {
      action?.fadeOut(0.15);
    };
  }, [actions, animationState, names, onAnimationChange]);

  return (
    <group ref={group} position={position} rotation={rotation} scale={scale}>
      <primitive object={model} />
    </group>
  );
}

export function preloadAvatar(url: string) {
  useGLTF.preload(url);
}
