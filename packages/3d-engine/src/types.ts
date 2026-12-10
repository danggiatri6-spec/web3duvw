export type WorldObjectId = "core" | "portal" | "satellite";

export interface WorldObjectSelection {
  id: WorldObjectId;
  label: string;
}

export interface WorldCanvasProps {
  /** Canvas clear color. */
  background?: string;
  /** Enable orbit controls for mouse/touch navigation. */
  controls?: boolean;
  /** Pixel ratio range. Keep the upper bound conservative for GPU memory. */
  dpr?: [number, number];
  /** Called when a scene object is selected. */
  onObjectSelect?: (selection: WorldObjectSelection) => void;
  /** Show the decorative star field and floor grid. */
  environment?: boolean;
}
