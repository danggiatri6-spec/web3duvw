export type SceneTransform = [number, number, number];
export type SceneScale = number | SceneTransform;

/** Serializable scene graph node. Children inherit the parent's transform. */
export interface SceneGraphNode {
  /** Stable identifier unique within the scene. */
  id: string;
  name: string;
  position?: SceneTransform;
  rotation?: SceneTransform;
  scale?: SceneScale;
  visible?: boolean;
  /** Optional GLTF/GLB asset URL rendered at this node's local transform. */
  assetUrl?: string;
  children?: SceneGraphNode[];
}

export interface SceneNodeSelection {
  id: string;
  name: string;
}

export interface SceneGraphProps {
  nodes: SceneGraphNode[];
  onNodeSelect?: (selection: SceneNodeSelection) => void;
}
