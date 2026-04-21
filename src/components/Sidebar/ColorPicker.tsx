import React from 'react'

interface ColorPickerProps {
  selectedColor: string
  onColorChange: (color: string) => void
}

const COLORS = [
  { name: 'Blue', value: '#3b82f6' },
  { name: 'Red', value: '#ef4444' },
  { name: 'Green', value: '#10b981' },
  { name: 'Yellow', value: '#f59e0b' },
  { name: 'Purple', value: '#8b5cf6' },
  { name: 'White', value: '#ffffff' },
]

export const ColorPicker = ({ selectedColor, onColorChange }: ColorPickerProps) => {
  return (
    <div className="control-group" style={{ marginTop: '10px' }}>
      <label>Shape Color</label>
      <select
        className="styled-select"
        value={selectedColor}
        onChange={(e) => onColorChange(e.target.value)}
        style={{ borderLeft: `8px solid ${selectedColor}` }}
      >
        {COLORS.map((color) => (
          <option key={color.value} value={color.value}>
            {color.name}
          </option>
        ))}
      </select>
    </div>
  )
}
