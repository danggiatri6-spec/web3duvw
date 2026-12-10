import { useState } from "react";
import { Float, MeshDistortMaterial, Sphere } from "@react-three/drei";
import type { ThreeEvent } from "@react-three/fiber";
import type { WorldObjectId } from "../types";

interface InteractiveOrbProps {
  id: WorldObjectId;
  color: string;
  position: [number, number, number];
  scale?: number;
  distort?: number;
  speed?: number;
  onSelect: (id: WorldObjectId) => void;
}

export function InteractiveOrb({
  id, color, position, scale = 1, distort = 0.22, speed = 1.2, onSelect,
}: InteractiveOrbProps) {
  const [hovered, setHovered] = useState(false);

  function select(event: ThreeEvent<MouseEvent>) {
    event.stopPropagation();
    onSelect(id);
  }

  return (
    <Float speed={speed} rotationIntensity={hovered ? 0.55 : 0.25} floatIntensity={0.45}>
      <Sphere
        args={[1, 48, 48]}
        position={position}
        scale={hovered ? scale * 1.08 : scale}
        onPointerOver={(event) => { event.stopPropagation(); setHovered(true); }}
        onPointerOut={() => setHovered(false)}
        onClick={select}
      >
        <MeshDistortMaterial
          color={color}
          roughness={0.24}
          metalness={0.3}
          distort={distort}
          speed={speed}
          emissive={color}
          emissiveIntensity={hovered ? 0.24 : 0.08}
        />
      </Sphere>
    </Float>
  );
}
