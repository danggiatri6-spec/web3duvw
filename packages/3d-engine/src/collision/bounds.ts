export type Vec3Tuple = readonly [number, number, number];

export interface Aabb {
  min: Vec3Tuple;
  max: Vec3Tuple;
}

/** Returns true when two axis-aligned bounds overlap or touch. */
export function intersectsAabb(a: Aabb, b: Aabb): boolean {
  return a.min[0] <= b.max[0] && a.max[0] >= b.min[0]
    && a.min[1] <= b.max[1] && a.max[1] >= b.min[1]
    && a.min[2] <= b.max[2] && a.max[2] >= b.min[2];
}

/** Returns true when a point lies inside or on the boundary of an AABB. */
export function containsPoint(bounds: Aabb, point: Vec3Tuple): boolean {
  return point[0] >= bounds.min[0] && point[0] <= bounds.max[0]
    && point[1] >= bounds.min[1] && point[1] <= bounds.max[1]
    && point[2] >= bounds.min[2] && point[2] <= bounds.max[2];
}

/** Builds a centered AABB from a position and non-negative half extents. */
export function aabbFromCenter(center: Vec3Tuple, halfExtents: Vec3Tuple): Aabb {
  return {
    min: [center[0] - Math.max(0, halfExtents[0]), center[1] - Math.max(0, halfExtents[1]), center[2] - Math.max(0, halfExtents[2])],
    max: [center[0] + Math.max(0, halfExtents[0]), center[1] + Math.max(0, halfExtents[1]), center[2] + Math.max(0, halfExtents[2])],
  };
}
