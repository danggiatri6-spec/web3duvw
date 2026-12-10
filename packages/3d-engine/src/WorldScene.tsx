import { useState } from "react";
import { Float, OrbitControls, Stars } from "@react-three/drei";
import type { WorldObjectId, WorldObjectSelection } from "./types";
import { InteractiveOrb } from "./components/InteractiveOrb";

interface WorldSceneProps {
  controls: boolean;
  environment: boolean;
  background: string;
  onObjectSelect?: (selection: WorldObjectSelection) => void;
}

const labels: Record<WorldObjectId, string> = {
  core: "WORLD Core",
  portal: "Portal",
  satellite: "Satellite",
};

export function WorldScene({ controls, environment, background, onObjectSelect }: WorldSceneProps) {
  const [selected, setSelected] = useState<WorldObjectId | null>(null);

  function select(id: WorldObjectId) {
    setSelected(id);
    onObjectSelect?.({ id, label: labels[id] });
  }

  return (
    <>
      <color attach="background" args={[background]} />
      <fog attach="fog" args={["#111916", 8, 22]} />
      <ambientLight intensity={0.65} />
      <directionalLight position={[4, 6, 5]} intensity={2.1} />
      <pointLight position={[-4, -2, -4]} intensity={1.5} color="#b8f36b" />
      <pointLight position={[4, 1, -2]} intensity={0.8} color="#7895ff" />

      {environment && (
        <>
          <Stars radius={35} depth={22} count={850} factor={2.1} saturation={0} fade speed={0.35} />
          <gridHelper args={[24, 48, "#34443a", "#202b25"]} position={[0, -1.65, 0]} />
        </>
      )}

      <Float speed={0.55} rotationIntensity={0.08} floatIntensity={0.12}>
        <mesh rotation={[Math.PI / 2.6, 0.15, 0]}>
          <torusGeometry args={[1.72, 0.012, 12, 120]} />
          <meshStandardMaterial color="#b8f36b" transparent opacity={selected === "core" ? 0.8 : 0.35} />
        </mesh>
      </Float>

      <InteractiveOrb id="core" color="#b8f36b" position={[0, 0, 0]} scale={0.92} distort={0.3} onSelect={select} />
      <InteractiveOrb id="portal" color="#8197ff" position={[-2.15, 0.35, -1.25]} scale={0.34} distort={0.16} speed={0.8} onSelect={select} />
      <InteractiveOrb id="satellite" color="#e6b77d" position={[2.05, -0.55, -1.1]} scale={0.25} distort={0.12} speed={1.5} onSelect={select} />

      {selected && (
        <mesh position={[0, -1.2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.9, 0.94, 64]} />
          <meshBasicMaterial color="#b8f36b" transparent opacity={0.75} />
        </mesh>
      )}

      {controls && (
        <OrbitControls
          makeDefault
          enablePan={false}
          enableDamping
          dampingFactor={0.06}
          minDistance={3.1}
          maxDistance={8}
          maxPolarAngle={Math.PI * 0.82}
        />
      )}
    </>
  );
}
