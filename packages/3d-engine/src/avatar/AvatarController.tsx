import { useCallback, useEffect, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { Avatar } from "./Avatar";
import type { AvatarAnimationState, AvatarControllerProps } from "./types";

/** Desktop keyboard controller: WASD/arrows move, Shift runs. */
export function AvatarController({
  url,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  moveSpeed = 2.2,
  runMultiplier = 1.8,
  enabled = true,
  onRigReady,
  onAnimationChange,
}: AvatarControllerProps) {
  const root = useRef<Group>(null);
  const keys = useRef(new Set<string>());
  const [animationState, setAnimationState] = useState<AvatarAnimationState>("idle");

  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    const key = event.key.toLowerCase();
    if (["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright", "shift"].includes(key)) {
      keys.current.add(key);
      if (key.startsWith("arrow") || key === " ") event.preventDefault();
    }
  }, []);
  const handleKeyUp = useCallback((event: KeyboardEvent) => {
    keys.current.delete(event.key.toLowerCase());
  }, []);

  useEffect(() => {
    if (!enabled) return;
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

  useFrame((_, delta) => {
    if (!root.current || !enabled) return;
    const pressed = keys.current;
    const x = Number(pressed.has("d") || pressed.has("arrowright")) - Number(pressed.has("a") || pressed.has("arrowleft"));
    const z = Number(pressed.has("s") || pressed.has("arrowdown")) - Number(pressed.has("w") || pressed.has("arrowup"));
    const length = Math.hypot(x, z);
    if (length === 0) {
      setAnimationState("idle");
      return;
    }
    const running = pressed.has("shift");
    const speed = moveSpeed * (running ? runMultiplier : 1);
    root.current.position.x += (x / length) * speed * delta;
    root.current.position.z += (z / length) * speed * delta;
    root.current.rotation.y = Math.atan2(x, z);
    setAnimationState(running ? "run" : "walk");
  });

  return (
    <group ref={root} position={position} rotation={rotation} scale={scale}>
      <Avatar url={url} animationState={animationState} onRigReady={onRigReady} onAnimationChange={onAnimationChange} />
    </group>
  );
}
