import React, { useRef } from 'react'

interface FileActionsProps {
  handleImportSTL: (e: React.ChangeEvent<HTMLInputElement>) => void
  handleExportSTL: () => void
}

export const FileActions = ({ handleImportSTL, handleExportSTL }: FileActionsProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null)

  return (
    <div className="control-group" style={{ flexDirection: 'row', gap: '8px' }}>
      <input 
        type="file" 
        accept=".stl" 
        ref={fileInputRef} 
        style={{ display: 'none' }} 
        onChange={handleImportSTL} 
      />
      <button className="btn btn-outline" style={{ flex: 1 }} onClick={() => fileInputRef.current?.click()}>
        Import STL
      </button>
      <button className="btn btn-outline" style={{ flex: 1 }} onClick={handleExportSTL}>
        Export STL
      </button>
    </div>
  )
}
