import React from 'react'

interface TransformSelectorProps {
  transformMode: 'translate' | 'scale'
  setTransformMode: (m: 'translate' | 'scale') => void
}

export const TransformSelector = ({
  transformMode,
  setTransformMode,
}: TransformSelectorProps) => {
  return (
    <div className="control-group" style={{ marginTop: '10px' }}>
      <label>Transform Mode</label>
      <div style={{ display: 'flex', gap: '8px' }}>
        <button 
           className={`btn ${transformMode === 'translate' ? 'btn-primary' : 'btn-outline'}`} 
           style={{ flex: 1 }} 
           onClick={() => setTransformMode('translate')}
        >
          Translate
        </button>
        <button 
           className={`btn ${transformMode === 'scale' ? 'btn-primary' : 'btn-outline'}`} 
           style={{ flex: 1 }} 
           onClick={() => setTransformMode('scale')}
        >
          Scale
        </button>
      </div>
    </div>
  )
}
