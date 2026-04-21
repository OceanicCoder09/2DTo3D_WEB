import * as THREE from 'three'
import type { ShapeData } from '../types'
import { exportToSTLManual, parseSTLManual } from '../services/stlService'

export const useSTL = (
  shapes: ShapeData[],
  setShapes: React.Dispatch<React.SetStateAction<ShapeData[]>>,
  setSelectedShapeId: (id: string | null) => void,
  exportGroupRef: React.RefObject<THREE.Group>
) => {
  const handleImportSTL = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (evt) => {
      const contents = evt.target?.result as string
      try {
        const vertices = parseSTLManual(contents)
        const geometry = new THREE.BufferGeometry()
        geometry.setAttribute('position', new THREE.BufferAttribute(vertices, 3))
        geometry.computeVertexNormals()
        geometry.center()
        
        const newShape: ShapeData = {
          id: Math.random().toString(36).substring(7),
          type: 'Imported',
          geometry: geometry,
          position: [0, 0, 0],
          is3D: true,
          scale: [1, 1, 1],
          rotation: [0, 0, 0],
        }
        setShapes(prev => [...prev, newShape])
        setSelectedShapeId(newShape.id)
      } catch (err) {
        console.error("Failed to parse STL", err)
        alert("Failed to parse STL file.")
      }
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  const handleExportSTL = () => {
    if (!exportGroupRef.current) return
    
    let fullStl = ""
    exportGroupRef.current.children.forEach((child) => {
      if (child.name === 'ShapeGroup') {
        const mesh = child.children.find((c) => c.name === 'ShapeMesh') as THREE.Mesh
        if (mesh && mesh.geometry) {
           fullStl += exportToSTLManual(mesh.geometry, `Shape_${child.id}`)
        }
      }
    })

    const blob = new Blob([fullStl], { type: 'text/plain' })
    
    const link = document.createElement('a')
    link.style.display = 'none'
    link.href = URL.createObjectURL(blob)
    link.download = 'exported_scene.stl'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return {
    handleImportSTL,
    handleExportSTL,
  }
}
