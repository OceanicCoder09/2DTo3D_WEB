import React from 'react'
import type { GeometryEngine } from '../../types'

interface EngineSelectorProps {
  engineMode: GeometryEngine
  setEngineMode: (m: GeometryEngine) => void
}

export const EngineSelector = ({
  engineMode,
  setEngineMode,
}: EngineSelectorProps) => {
  return (
    <div className="control-group" style={{ marginTop: '10px' }}>
      <label>Geometry Engine</label>
      <div style={{ display: 'flex', gap: '8px' }}>
        <button 
           className={`btn ${engineMode === 'Standard' ? 'btn-primary' : 'btn-outline'}`} 
           style={{ flex: 1, fontSize: '0.8rem' }} 
           onClick={() => setEngineMode('Standard')}
        >
          Standard
        </button>
        <button 
           className={`btn ${engineMode === 'LowLevel' ? 'btn-primary' : 'btn-outline'}`} 
           style={{ flex: 1, fontSize: '0.8rem' }} 
           onClick={() => setEngineMode('LowLevel')}
        >
          Low-Level
        </button>
      </div>
    </div>
  )
}
