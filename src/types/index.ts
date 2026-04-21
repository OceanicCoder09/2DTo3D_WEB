import * as THREE from 'three'

export type ShapeType = 'Triangle' | 'Square' | 'Rectangle' | 'Circle' | 'Imported'

export type GeometryEngine = 'Standard' | 'LowLevel'

export interface ShapeData {
  id: string
  type: ShapeType
  position: [number, number, number]
  is3D: boolean
  scale: [number, number, number]
  rotation: [number, number, number]
  color?: string
  geometry?: THREE.BufferGeometry // For imported STL
}
