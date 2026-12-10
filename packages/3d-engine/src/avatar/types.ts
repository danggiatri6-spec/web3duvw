export type AvatarAnimationState = "idle" | "walk" | "run";

export interface AvatarRigInfo {
  boneNames: string[];
  animationClips: string[];
}

export interface AvatarAnimationChange {
  requested: AvatarAnimationState;
  activeClip: string | null;
}

export interface AvatarProps {
  url: string;
  animationState?: AvatarAnimationState;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number | [number, number, number];
  onRigReady?: (rig: AvatarRigInfo) => void;
  onAnimationChange?: (change: AvatarAnimationChange) => void;
}

export interface AvatarControllerProps {
  url: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number | [number, number, number];
  moveSpeed?: number;
  runMultiplier?: number;
  enabled?: boolean;
  onRigReady?: AvatarProps["onRigReady"];
  onAnimationChange?: AvatarProps["onAnimationChange"];
}
