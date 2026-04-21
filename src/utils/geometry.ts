import * as THREE from 'three'
import type { ShapeType } from '../types'

export interface Point2D {
  x: number;
  y: number;
}

// Low-Level: Returns point arrays for manual triangulation
export const getShapePoints = (type: ShapeType): Point2D[] => {
  switch (type) {
    case 'Triangle':
      return [
        { x: 0, y: 1 },
        { x: 0.866, y: -0.5 },
        { x: -0.866, y: -0.5 }
      ]
    case 'Square':
      return [
        { x: -1, y: -1 },
        { x: 1, y: -1 },
        { x: 1, y: 1 },
        { x: -1, y: 1 }
      ]
    case 'Rectangle':
      return [
        { x: -1.5, y: -1 },
        { x: 1.5, y: -1 },
        { x: 1.5, y: 1 },
        { x: -1.5, y: 1 }
      ]
    case 'Circle': {
      const points: Point2D[] = []
      const segments = 32
      for (let i = 0; i < segments; i++) {
        const theta = (i / segments) * Math.PI * 2
        points.push({ x: Math.cos(theta), y: Math.sin(theta) })
      }
      return points
    }
    default:
      return []
  }
}

// Standard: Returns THREE.Shape for high-level helpers
export const getThreeShape = (type: ShapeType): THREE.Shape => {
  const shape = new THREE.Shape()
  const points = getShapePoints(type)
  if (points.length > 0) {
    shape.moveTo(points[0].x, points[0].y)
    for (let i = 1; i < points.length; i++) {
      shape.lineTo(points[i].x, points[i].y)
    }
    shape.closePath()
  }
  return shape
}
