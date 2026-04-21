
export interface Point2D {
  x: number;
  y: number;
}

export const triangulateEarClipping = (points: Point2D[]) => {
  const n = points.length;

  if (n < 3) {
    return {
      vertices: new Float32Array(0),
      indices: new Uint16Array(0),
    };
  }

  const indices: number[] = [];
  const vertexIndices = Array.from({ length: n }, (_, i) => i);
  let currentPoints = [...vertexIndices];

  while (currentPoints.length > 3) {
    let earFound = false;

    for (let i = 0; i < currentPoints.length; i++) {
      const prev =
        currentPoints[(i + currentPoints.length - 1) % currentPoints.length];
      const curr = currentPoints[i];
      const next = currentPoints[(i + 1) % currentPoints.length];

      if (isEar(prev, curr, next, currentPoints, points)) {
        indices.push(prev, curr, next);
        currentPoints.splice(i, 1);
        earFound = true;
        break;
      }
    }

    // fallback (rare case)
    if (!earFound) {
      const i = 0;
      indices.push(
        currentPoints[(i + currentPoints.length - 1) % currentPoints.length],
        currentPoints[i],
        currentPoints[(i + 1) % currentPoints.length]
      );
      currentPoints.splice(i, 1);
    }
  }

  // last triangle
  indices.push(currentPoints[0], currentPoints[1], currentPoints[2]);

  // vertices (x, y, z)
  const vertices = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    vertices[i * 3] = points[i].x;
    vertices[i * 3 + 1] = points[i].y;
    vertices[i * 3 + 2] = 0;
  }

  return {
    vertices,
    indices: new Uint16Array(indices),
  };
};

export const triangulateFan = (points: Point2D[]) => {
  const n = points.length;

  if (n < 3) {
    return {
      vertices: new Float32Array(0),
      indices: new Uint16Array(0),
    };
  }

  const indices: number[] = [];

  for (let i = 1; i < n - 1; i++) {
    indices.push(0, i, i + 1);
  }

  const vertices = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    vertices[i * 3] = points[i].x;
    vertices[i * 3 + 1] = points[i].y;
    vertices[i * 3 + 2] = 0;
  }

  return {
    vertices,
    indices: new Uint16Array(indices),
  };
};

const isEar = (
  p1Idx: number,
  p2Idx: number,
  p3Idx: number,
  currentIndices: number[],
  allPoints: Point2D[]
): boolean => {
  const a = allPoints[p1Idx];
  const b = allPoints[p2Idx];
  const c = allPoints[p3Idx];

  // check convex
  const area =
    (b.x - a.x) * (c.y - a.y) -
    (b.y - a.y) * (c.x - a.x);

  if (area <= 0) return false;

  // check if any point inside triangle
  for (const idx of currentIndices) {
    if (idx === p1Idx || idx === p2Idx || idx === p3Idx) continue;

    if (pointInTriangle(allPoints[idx], a, b, c)) {
      return false;
    }
  }

  return true;
};

const pointInTriangle = (
  p: Point2D,
  a: Point2D,
  b: Point2D,
  c: Point2D
): boolean => {
  const det =
    (b.y - c.y) * (a.x - c.x) +
    (c.x - b.x) * (a.y - c.y);

  const u =
    ((b.y - c.y) * (p.x - c.x) +
      (c.x - b.x) * (p.y - c.y)) /
    det;

  const v =
    ((c.y - a.y) * (p.x - c.x) +
      (a.x - c.x) * (p.y - c.y)) /
    det;

  const w = 1 - u - v;

  return u >= 0 && v >= 0 && w >= 0;
};