import React, { useState, useRef } from 'react'
import * as THREE from 'three'
import { Sidebar } from './components/Sidebar'
import { MainScene } from './components/Scene/MainScene'
import { useShapes } from './hooks/useShapes'
import { useSTL } from './hooks/useSTL'

function App() {
  const {
    shapes,
    setShapes,
    selectedShapeId,
    setSelectedShapeId,
    shapeType,
    setShapeType,
    engineMode,
    setEngineMode,
    addShape,
    updateShape,
    deleteShape,
    convertTo3D,
  } = useShapes()

  const exportGroupRef = useRef<THREE.Group>(null)
  const [transformMode, setTransformMode] = useState<'translate' | 'scale'>('translate')

  const { handleImportSTL, handleExportSTL } = useSTL(
    shapes,
    setShapes,
    setSelectedShapeId,
    exportGroupRef
  )

  return (
    <div className="app-container">
      <Sidebar 
        shapes={shapes}
        shapeType={shapeType}
        setShapeType={setShapeType}
        selectedShapeId={selectedShapeId}
        setSelectedShapeId={setSelectedShapeId}
        transformMode={transformMode}
        setTransformMode={setTransformMode}
        engineMode={engineMode}
        setEngineMode={setEngineMode}
        addShape={() => addShape()}
        convertTo3D={() => convertTo3D()}
        deleteShape={deleteShape}
        updateShape={updateShape}
        handleImportSTL={handleImportSTL}
        handleExportSTL={handleExportSTL}
      />

      <MainScene 
        shapes={shapes}
        selectedShapeId={selectedShapeId}
        setSelectedShapeId={setSelectedShapeId}
        updateShape={updateShape}
        transformMode={transformMode}
        engineMode={engineMode}
        exportGroupRef={exportGroupRef}
      />
      
      {shapes.length === 0 && (
        <div className="hint-toast">
          Add a 2D shape to begin modeling
        </div>
      )}
    </div>
  )
}

export default App
