import React from 'react'
import type { ShapeData } from '../../types'

interface ShapeListProps {
  shapes: ShapeData[]
  selectedShapeId: string | null
  setSelectedShapeId: (id: string | null) => void
  deleteShape: (id: string) => void
}

export const ShapeList = ({
  shapes,
  selectedShapeId,
  setSelectedShapeId,
  deleteShape,
}: ShapeListProps) => {
  return (
    <div className="control-group" style={{ marginTop: '20px' }}>
      <label>Shapes in Scene</label>
      <div className="shape-list">
        {shapes.length === 0 && (
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No shapes added yet.</p>
        )}
        {shapes.map((s) => (
          <div
            key={s.id}
            className="shape-item"
            style={{ borderColor: selectedShapeId === s.id ? 'var(--accent)' : 'transparent' }}
            onClick={() => setSelectedShapeId(s.id)}
          >
            <span>
              {s.type} {s.is3D ? '(3D)' : '(2D)'}
            </span>
            <button
              className="delete-btn"
              onClick={(e) => {
                e.stopPropagation()
                deleteShape(s.id)
              }}
              title="Delete shape"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
