import { useRef, useMemo } from 'react'
import * as THREE from 'three'
import { TransformControls } from '@react-three/drei'
import type { ShapeData, GeometryEngine } from '../types'
import { getShapePoints, getThreeShape } from '../utils/geometry'
import { triangulateEarClipping } from '../services/triangulation'

export interface ShapeObjectProps {
  data: ShapeData
  isSelected: boolean
  onSelect: () => void
  updateShape: (id: string, updates: Partial<ShapeData>) => void
  transformMode: 'translate' | 'scale'
  engineMode: GeometryEngine
}

export const ShapeObject = ({
  data,
  isSelected,
  onSelect,
  updateShape,
  transformMode,
  engineMode,
}: ShapeObjectProps) => {
  const meshRef = useRef<THREE.Mesh>(null)
  const transformRef = useRef<any>(null)

  const [geometry, edgesGeometry, wireframeGeometry] = useMemo(() => {
    if (data.type === 'Imported' && data.geometry) {
      const geom = data.geometry.clone()
      const edges = new THREE.EdgesGeometry(geom)
      const wire = new THREE.WireframeGeometry(geom)
      return [geom, edges, wire]
    }

    let geom: THREE.BufferGeometry

    if (engineMode === 'Standard') {
      const shape = getThreeShape(data.type)
      if (data.is3D) {
        if (data.type === 'Circle') {
          geom = new THREE.SphereGeometry(1, 32, 32)
        } else {
          const extrudeSettings = {
            depth: 2,
            bevelEnabled: true,
            bevelSegments: 2,
            steps: 2,
            bevelSize: 0.1,
            bevelThickness: 0.1,
            curveSegments: 12,
          }
          geom = new THREE.ExtrudeGeometry(shape, extrudeSettings)
        }
      } else {
        geom = new THREE.ShapeGeometry(shape, data.type === 'Circle' ? 32 : 12)
      }
    } else {
      // Low-Level Engine
      if (data.type === 'Circle' && data.is3D) {
        geom = new THREE.SphereGeometry(1, 32, 32)
      } else {
        const points = getShapePoints(data.type)
        const { vertices: baseVertices, indices: baseIndices } = triangulateEarClipping(points)
        geom = new THREE.BufferGeometry()

        if (data.is3D) {
          const depth = 2
          const n = points.length
          const totalVertices = n * 2
          const vertices = new Float32Array(totalVertices * 3)
          const indices: number[] = []

          for (let i = 0; i < n; i++) {
            vertices[i * 3] = points[i].x
            vertices[i * 3 + 1] = points[i].y
            vertices[i * 3 + 2] = -depth / 2
            vertices[(i + n) * 3] = points[i].x
            vertices[(i + n) * 3 + 1] = points[i].y
            vertices[(i + n) * 3 + 2] = depth / 2
          }

          for (let i = 0; i < baseIndices.length; i += 3) {
            indices.push(baseIndices[i + 2], baseIndices[i + 1], baseIndices[i])
            indices.push(baseIndices[i] + n, baseIndices[i + 1] + n, baseIndices[i + 2] + n)
          }

          for (let i = 0; i < n; i++) {
            const next = (i + 1) % n
            indices.push(i, next, i + n)
            indices.push(next, next + n, i + n)
          }

          geom.setAttribute('position', new THREE.BufferAttribute(vertices, 3))
          geom.setIndex(indices)
        } else {
          geom.setAttribute('position', new THREE.BufferAttribute(baseVertices, 3))
          geom.setIndex(Array.from(baseIndices))
        }
      }
    }

    geom.computeVertexNormals()
    geom.center()

    const edges = new THREE.EdgesGeometry(geom)
    const wire = new THREE.WireframeGeometry(geom)
    return [geom, edges, wire]
  }, [data.type, data.is3D, data.geometry, engineMode])

  return (
    <>
      <group position={data.position} scale={data.scale} rotation={data.rotation} name="ShapeGroup">
        <mesh
          name="ShapeMesh"
          ref={meshRef}
          castShadow
          receiveShadow
          onClick={(e) => {
            e.stopPropagation()
            onSelect()
          }}
          geometry={geometry}
        >
          <meshStandardMaterial
            color={data.color || (data.is3D ? "#3b82f6" : "#ffffff")}
            roughness={0.2}
            metalness={0.8}
            transparent={!data.is3D}
            opacity={data.is3D ? 1 : 0}
            depthWrite={data.is3D}
            side={THREE.DoubleSide}
          />
        </mesh>
        
        {/* Draw outlines */}
        <lineSegments geometry={edgesGeometry}>
          <lineBasicMaterial color={isSelected ? '#ffffff' : (data.is3D ? '#1e293b' : '#3b82f6')} linewidth={2} />
        </lineSegments>

        {/* Draw Triangulation for 3D overlay */}
        {data.is3D && (
           <lineSegments geometry={wireframeGeometry}>
             <lineBasicMaterial color="#ffffff" opacity={0.6} transparent />
           </lineSegments>
        )}
      </group>

      {isSelected && meshRef.current && (
        <TransformControls
          ref={transformRef}
          object={meshRef.current}
          mode={transformMode}
          onMouseUp={() => {
            if (meshRef.current) {
              if (transformMode === 'translate') {
                const pos = meshRef.current.position.toArray()
                updateShape(data.id, { 
                  position: [
                    data.position[0] + pos[0], 
                    data.position[1] + pos[1], 
                    data.position[2] + pos[2]
                  ] 
                })
                meshRef.current.position.set(0,0,0) 
              } else if (transformMode === 'scale') {
                const sc = meshRef.current.scale.toArray()
                updateShape(data.id, { 
                  scale: [
                    data.scale[0] * sc[0], 
                    data.scale[1] * sc[1], 
                    data.scale[2] * sc[2]
                  ] 
                })
                meshRef.current.scale.set(1,1,1)
              }
            }
          }}
        />
      )}
    </>
  )
}
