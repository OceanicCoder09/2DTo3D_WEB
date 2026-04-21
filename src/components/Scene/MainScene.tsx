import React from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Grid, Environment, ContactShadows } from '@react-three/drei'
import { ShapeObject } from '../ShapeObject'
import type { ShapeData } from '../../types'

interface MainSceneProps {
  shapes: ShapeData[]
  selectedShapeId: string | null
  setSelectedShapeId: (id: string | null) => void
  updateShape: (id: string, updates: Partial<ShapeData>) => void
  transformMode: 'translate' | 'scale'
  engineMode: 'Standard' | 'LowLevel'
  exportGroupRef: React.RefObject<THREE.Group>
}

export const MainScene = ({
  shapes,
  selectedShapeId,
  setSelectedShapeId,
  updateShape,
  transformMode,
  engineMode,
  exportGroupRef,
}: MainSceneProps) => {
  return (
    <div className="canvas-container" onClick={(e) => {
       if (e.target === e.currentTarget) setSelectedShapeId(null)
    }}>
      <Canvas shadows camera={{ position: [5, 5, 5], fov: 50 }} onPointerMissed={() => setSelectedShapeId(null)}>
        <color attach="background" args={['#0f172a']} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} castShadow />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />

        <Grid infiniteGrid fadeDistance={20} cellColor="#1e293b" sectionColor="#334155" />
        <ContactShadows opacity={0.4} scale={20} blur={2} far={10} position={[0, -0.01, 0]} />

        <group ref={exportGroupRef}>
          {shapes.map((s) => (
            <ShapeObject
              key={s.id}
              data={s}
              isSelected={selectedShapeId === s.id}
              onSelect={() => setSelectedShapeId(s.id)}
              updateShape={updateShape}
              transformMode={transformMode}
              engineMode={engineMode}
            />
          ))}
        </group>

        <OrbitControls makeDefault />
        <Environment preset="city" />
      </Canvas>
    </div>
  )
}
