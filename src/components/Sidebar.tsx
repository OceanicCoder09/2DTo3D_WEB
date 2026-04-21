import React from 'react'
import type { ShapeType, ShapeData, GeometryEngine } from '../types'
import { Header } from './Sidebar/Header'
import { FileActions } from './Sidebar/FileActions'
import { ShapeCreator } from './Sidebar/ShapeCreator'
import { TransformSelector } from './Sidebar/TransformSelector'
import { ShapeList } from './Sidebar/ShapeList'
import { EngineSelector } from './Sidebar/EngineSelector'
import { ColorPicker } from './Sidebar/ColorPicker'

export interface SidebarProps {
  shapes: ShapeData[]
  shapeType: ShapeType
  setShapeType: (t: ShapeType) => void
  selectedShapeId: string | null
  setSelectedShapeId: (id: string | null) => void
  transformMode: 'translate' | 'scale'
  setTransformMode: (m: 'translate' | 'scale') => void
  engineMode: GeometryEngine
  setEngineMode: (m: GeometryEngine) => void
  addShape: () => void
  convertTo3D: () => void
  deleteShape: (id: string) => void
  updateShape: (id: string, updates: Partial<ShapeData>) => void
  handleImportSTL: (e: React.ChangeEvent<HTMLInputElement>) => void
  handleExportSTL: () => void
}

export const Sidebar = ({
  shapes,
  shapeType,
  setShapeType,
  selectedShapeId,
  setSelectedShapeId,
  transformMode,
  setTransformMode,
  engineMode,
  setEngineMode,
  addShape,
  convertTo3D,
  deleteShape,
  updateShape,
  handleImportSTL,
  handleExportSTL,
}: SidebarProps) => {
  const selectedShape = shapes.find(s => s.id === selectedShapeId)

  return (
    <div className="sidebar">
      <Header />
      
      <FileActions 
        handleImportSTL={handleImportSTL} 
        handleExportSTL={handleExportSTL} 
      />

      <EngineSelector 
        engineMode={engineMode}
        setEngineMode={setEngineMode}
      />

      <ShapeCreator 
        shapeType={shapeType}
        setShapeType={setShapeType}
        addShape={addShape}
        selectedShapeId={selectedShapeId}
        convertTo3D={convertTo3D}
      />

      {selectedShapeId && (
        <ColorPicker 
          selectedColor={selectedShape?.color || '#3b82f6'} 
          onColorChange={(color) => updateShape(selectedShapeId, { color })}
        />
      )}

      <TransformSelector 
        transformMode={transformMode}
        setTransformMode={setTransformMode}
      />

      <ShapeList 
        shapes={shapes}
        selectedShapeId={selectedShapeId}
        setSelectedShapeId={setSelectedShapeId}
        deleteShape={deleteShape}
      />
    </div>
  )
}
