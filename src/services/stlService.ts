import * as THREE from 'three'

/**
 * Manual STL Service for ASCII export and import.
 */

export const exportToSTLManual = (geometry: THREE.BufferGeometry, solidName: string = "model"): string => {
  const positionAttribute = geometry.getAttribute('position')
  const index = geometry.getIndex()
  
  let stl = `solid ${solidName}\n`

  const getVertex = (i: number) => {
    return `${positionAttribute.getX(i).toFixed(6)} ${positionAttribute.getY(i).toFixed(6)} ${positionAttribute.getZ(i).toFixed(6)}`
  }

  if (index) {
    for (let i = 0; i < index.count; i += 3) {
      const idx1 = index.getX(i)
      const idx2 = index.getX(i + 1)
      const idx3 = index.getX(i + 2)

      // Calculate normal manually for the facet
      const v1 = new THREE.Vector3(positionAttribute.getX(idx1), positionAttribute.getY(idx1), positionAttribute.getZ(idx1))
      const v2 = new THREE.Vector3(positionAttribute.getX(idx2), positionAttribute.getY(idx2), positionAttribute.getZ(idx2))
      const v3 = new THREE.Vector3(positionAttribute.getX(idx3), positionAttribute.getY(idx3), positionAttribute.getZ(idx3))
      
      const normal = new THREE.Vector3().crossVectors(
        new THREE.Vector3().subVectors(v2, v1),
        new THREE.Vector3().subVectors(v3, v1)
      ).normalize()

      stl += `  facet normal ${normal.x.toFixed(6)} ${normal.y.toFixed(6)} ${normal.z.toFixed(6)}\n`
      stl += `    outer loop\n`
      stl += `      vertex ${getVertex(idx1)}\n`
      stl += `      vertex ${getVertex(idx2)}\n`
      stl += `      vertex ${getVertex(idx3)}\n`
      stl += `    endloop\n`
      stl += `  endfacet\n`
    }
  } else {
    
    for (let i = 0; i < positionAttribute.count; i += 3) {
      const v1 = new THREE.Vector3(positionAttribute.getX(i), positionAttribute.getY(i), positionAttribute.getZ(i))
      const v2 = new THREE.Vector3(positionAttribute.getX(i+1), positionAttribute.getY(i+1), positionAttribute.getZ(i+1))
      const v3 = new THREE.Vector3(positionAttribute.getX(i+2), positionAttribute.getY(i+2), positionAttribute.getZ(i+2))

      const normal = new THREE.Vector3().crossVectors(
        new THREE.Vector3().subVectors(v2, v1),
        new THREE.Vector3().subVectors(v3, v1)
      ).normalize()

      stl += `  facet normal ${normal.x.toFixed(6)} ${normal.y.toFixed(6)} ${normal.z.toFixed(6)}\n`
      stl += `    outer loop\n`
      stl += `      vertex ${getVertex(i)}\n`
      stl += `      vertex ${getVertex(i + 1)}\n`
      stl += `      vertex ${getVertex(i + 2)}\n`
      stl += `    endloop\n`
      stl += `  endfacet\n`
    }
  }

  stl += `endsolid ${solidName}\n`
  return stl
}

export const parseSTLManual = (text: string): Float32Array => {
  const lines = text.split('\n')
  const vertices: number[] = []

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim()
    if (line.startsWith('vertex')) {
      const parts = line.split(/\s+/)
      if (parts.length >= 4) {
        vertices.push(
          parseFloat(parts[1]),
          parseFloat(parts[2]),
          parseFloat(parts[3])
        )
      }
    }
  }

  return new Float32Array(vertices)
}
