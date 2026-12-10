import type { ThreeEvent } from "@react-three/fiber";
import type { SceneGraphNode, SceneGraphProps } from "./types";
import { ModelAssetBoundary } from "../loaders/ModelAssetBoundary";

interface SceneGraphItemProps {
  node: SceneGraphNode;
  onNodeSelect?: SceneGraphProps["onNodeSelect"];
}

function SceneGraphItem({ node, onNodeSelect }: SceneGraphItemProps) {
  function select(event: ThreeEvent<MouseEvent>) {
    if (!onNodeSelect) return;
    event.stopPropagation();
    onNodeSelect({ id: node.id, name: node.name });
  }

  return (
    <group
      name={node.name}
      position={node.position ?? [0, 0, 0]}
      rotation={node.rotation ?? [0, 0, 0]}
      scale={node.scale ?? 1}
      visible={node.visible ?? true}
      onClick={onNodeSelect ? select : undefined}
    >
      {node.assetUrl ? <ModelAssetBoundary url={node.assetUrl} /> : null}
      {node.children?.map((child) => (
        <SceneGraphItem key={child.id} node={child} onNodeSelect={onNodeSelect} />
      ))}
    </group>
  );
}

/** Recursively renders a serializable hierarchy of transformed scene nodes. */
export function SceneGraph({ nodes, onNodeSelect }: SceneGraphProps) {
  return (
    <group name="WORLD SceneGraph">
      {nodes.map((node) => (
        <SceneGraphItem key={node.id} node={node} onNodeSelect={onNodeSelect} />
      ))}
    </group>
  );
}
