import { useCallback, useEffect, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { MathUtils, Vector3, type Group } from "three";
import { Avatar } from "./Avatar";
import type { AvatarAnimationState, AvatarControllerProps } from "./types";

export interface AvatarMovementBounds {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

export interface ControlledAvatarProps extends AvatarControllerProps {
  cameraFollow?: boolean;
  cameraOffset?: [number, number, number];
  cameraSmoothing?: number;
  maxFrameDelta?: number;
  movementBounds?: AvatarMovementBounds;
}

/** Desktop controller: WASD/arrows move, Shift runs. Optional camera follow and rectangular bounds. */
export function AvatarController({
  url,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  moveSpeed = 2.2,
  runMultiplier = 1.8,
  enabled = true,
  cameraFollow = false,
  cameraOffset = [0, 3.5, 6],
  cameraSmoothing = 7,
  maxFrameDelta = 0.05,
  movementBounds,
  onRigReady,
  onAnimationChange,
}: ControlledAvatarProps) {
  const root = useRef<Group>(null);
  const keys = useRef(new Set<string>());
  const currentState = useRef<AvatarAnimationState>("idle");
  const [animationState, setAnimationState] = useState<AvatarAnimationState>("idle");
  const { camera } = useThree();
  const cameraTarget = useRef(new Vector3());

  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    const target = event.target;
    if (target instanceof HTMLElement && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT", "BUTTON"].includes(target.tagName))) return;
    const key = event.key.toLowerCase();
    if (["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright", "shift"].includes(key)) {
      keys.current.add(key);
      if (key.startsWith("arrow")) event.preventDefault();
    }
  }, []);
  const handleKeyUp = useCallback((event: KeyboardEvent) => {
    keys.current.delete(event.key.toLowerCase());
  }, []);

  useEffect(() => {
    if (!enabled) {
      keys.current.clear();
      return;
    }
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    const clear = () => keys.current.clear();
    window.addEventListener("blur", clear);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      window.removeEventListener("blur", clear);
      keys.current.clear();
    };
  }, [enabled, handleKeyDown, handleKeyUp]);

  useFrame((_, rawDelta) => {
    if (!root.current) return;
    // Avoid large movement jumps after a suspended/background tab resumes.
    const delta = Math.min(Math.max(rawDelta, 0), Math.max(maxFrameDelta, 0.001));
    const pressed = keys.current;
    if (enabled) {
      const x = Number(pressed.has("d") || pressed.has("arrowright")) - Number(pressed.has("a") || pressed.has("arrowleft"));
      const z = Number(pressed.has("s") || pressed.has("arrowdown")) - Number(pressed.has("w") || pressed.has("arrowup"));
      const length = Math.hypot(x, z);
      if (length > 0) {
        const running = pressed.has("shift");
        const speed = moveSpeed * (running ? runMultiplier : 1);
        const nextX = root.current.position.x + (x / length) * speed * delta;
        const nextZ = root.current.position.z + (z / length) * speed * delta;
        root.current.position.x = movementBounds ? MathUtils.clamp(nextX, movementBounds.minX, movementBounds.maxX) : nextX;
        root.current.position.z = movementBounds ? MathUtils.clamp(nextZ, movementBounds.minZ, movementBounds.maxZ) : nextZ;
        root.current.rotation.y = Math.atan2(x, z);
      }
      const nextState: AvatarAnimationState = length === 0 ? "idle" : pressed.has("shift") ? "run" : "walk";
      if (nextState !== currentState.current) {
        currentState.current = nextState;
        setAnimationState(nextState);
      }
    }
    if (cameraFollow) {
      cameraTarget.current.set(
        root.current.position.x + cameraOffset[0],
        root.current.position.y + cameraOffset[1],
        root.current.position.z + cameraOffset[2],
      );
      camera.position.lerp(cameraTarget.current, 1 - Math.exp(-cameraSmoothing * delta));
      camera.lookAt(root.current.position.x, root.current.position.y + 1, root.current.position.z);
    }
  });

  return (
    <group ref={root} position={position} rotation={rotation} scale={scale}>
      <Avatar url={url} animationState={animationState} onRigReady={onRigReady} onAnimationChange={onAnimationChange} />
    </group>
  );
}
