import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Vector3, type Group, type Object3D } from "three";

export interface ProximityTriggerProps {
  target: React.RefObject<Object3D | null>;
  radius?: number;
  enabled?: boolean;
  interactionKey?: string;
  onInteract: () => void;
  onAvailabilityChange?: (available: boolean) => void;
  children?: React.ReactNode;
}

/** Fires once per key press while the target is within range of this trigger. */
export function ProximityTrigger({ target, radius = 2, enabled = true, interactionKey = "e", onInteract, onAvailabilityChange, children }: ProximityTriggerProps) {
  const trigger = useRef<Group>(null);
  const available = useRef(false);
  const targetPosition = useRef(new Vector3());
  const triggerPosition = useRef(new Vector3());
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const element = document.activeElement;
      if (element instanceof HTMLElement && (element.isContentEditable || ["INPUT", "TEXTAREA", "SELECT", "BUTTON"].includes(element.tagName))) return;
      if (event.key.toLowerCase() !== interactionKey.toLowerCase() || event.repeat) return;
      if (enabled && available.current) onInteract();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [enabled, interactionKey, onInteract]);
  useFrame(() => {
    const next = Boolean(enabled && target.current && trigger.current && target.current.getWorldPosition(targetPosition.current).distanceTo(trigger.current.getWorldPosition(triggerPosition.current)) <= Math.max(0, radius));
    if (next !== available.current) { available.current = next; onAvailabilityChange?.(next); }
  });
  return <group ref={trigger}>{children}</group>;
}
