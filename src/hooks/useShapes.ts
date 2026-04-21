import { useState } from 'react'
import type { ShapeData, ShapeType, GeometryEngine } from '../types'

export const useShapes = () => {
  const [shapes, setShapes] = useState<ShapeData[]>([])
  const [selectedShapeId, setSelectedShapeId] = useState<string | null>(null)
  const [shapeType, setShapeType] = useState<ShapeType>('Square')
  const [engineMode, setEngineMode] = useState<GeometryEngine>('Standard')

  const selectedShape = shapes.find(s => s.id === selectedShapeId) || null

  const addShape = (type: ShapeType = shapeType) => {
    const newShape: ShapeData = {
      id: Math.random().toString(36).substring(7),
      type: type,
      position: [0, 0, 0],
      is3D: false,
      scale: [1, 1, 1],
      rotation: [-(Math.PI / 2), 0, 0],
      color: '#3b82f6',
    }
    setShapes(prev => [...prev, newShape])
    setSelectedShapeId(newShape.id)
  }

  const updateShape = (id: string, updates: Partial<ShapeData>) => {
    setShapes(prev => prev.map((s) => (s.id === id ? { ...s, ...updates } : s)))
  }

  const deleteShape = (id: string) => {
    setShapes(prev => prev.filter((s) => s.id !== id))
    if (selectedShapeId === id) setSelectedShapeId(null)
  }

  const convertTo3D = (id: string | null = selectedShapeId) => {
    if (id) {
      const shape = shapes.find(s => s.id === id)
      if (shape && !shape.is3D && shape.type !== 'Imported') {
        updateShape(id, { is3D: true, rotation: [0, 0, 0] })
      }
    }
  }

  return {
    shapes,
    setShapes,
    selectedShapeId,
    setSelectedShapeId,
    selectedShape,
    shapeType,
    setShapeType,
    engineMode,
    setEngineMode,
    addShape,
    updateShape,
    deleteShape,
    convertTo3D,
  }
}
