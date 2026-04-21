import React from 'react'
import type { ShapeType } from '../../types'

interface ShapeCreatorProps {
  shapeType: ShapeType
  setShapeType: (t: ShapeType) => void
  addShape: () => void
  selectedShapeId: string | null
  convertTo3D: () => void
}

export const ShapeCreator = ({
  shapeType,
  setShapeType,
  addShape,
  selectedShapeId,
  convertTo3D,
}: ShapeCreatorProps) => {
  return (
    <>
      <div className="control-group">
        <label>Select Shape</label>
        <select
          className="styled-select"
          value={shapeType}
          onChange={(e) => setShapeType(e.target.value as ShapeType)}
        >
          <option value="Triangle">Triangle</option>
          <option value="Square">Square</option>
          <option value="Rectangle">Rectangle</option>
          <option value="Circle">Circle</option>
        </select>
      </div>

      <button className="btn btn-primary" onClick={addShape}>
        <span style={{ fontSize: '1.2rem' }}>+</span> Add {shapeType}
      </button>

      {selectedShapeId && (
        <button className="btn btn-success" onClick={convertTo3D} style={{ marginTop: '10px' }}>
          ✨ Convert Selected to 3D
        </button>
      )}
    </>
  )
}
