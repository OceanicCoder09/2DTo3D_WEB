# Geometry Engines Documentation

This document explains the two distinct geometry implementations used in this application: the **Standard Engine** and the **Low-Level (Manual) Engine**.

---

## 🏗️ Engine Overview

The application features a "Dual Geometry Engine" approach, allowing users to switch between high-level Three.js abstractions and manual, buffer-level geometry processing.

| Feature | Standard Engine | Low-Level Engine |
| :--- | :--- | :--- |
| **Philosophy** | Use Three.js built-in classes | Manual vertex and index management |
| **Triangulation** | `THREE.ShapeGeometry` / `THREE.ExtrudeGeometry` | Manual Ear Clipping Algorithm |
| **Imports/Exports** | `STLLoader` / `STLExporter` (Three.js) | Manual ASCII STL Parsing/Generation |
| **Performance** | Optimized for general use | Potentially faster for simple shapes / Transparent logic |

---

## 📍 Code Locations

### 1. Standard Engine
The standard implementation relies on the official Three.js libraries and geometric primitives.

- **Primary Logic**: `src/components/ShapeObject.tsx`
  - See the `if (engineMode === 'Standard')` block (approx. line 38).
- **Shape Definitions**: `src/utils/geometry.ts`
  - `getThreeShape(type)`: Converts shape types into `THREE.Shape` objects.

### 2. Low-Level Engine
The low-level implementation uses custom services to build geometry from scratch using raw buffers.

- **Primary Logic**: `src/components/ShapeObject.tsx`
  - See the `else` block (approx. line 59) where `THREE.BufferGeometry` is manually populated.
- **Triangulation Service**: `src/services/triangulation.ts`
  - Contains the `triangulateEarClipping` function (Manual Ear Clipping).
- **STL Service**: `src/services/stlService.ts`
  - `exportToSTLManual`: Manual ASCII STL exporter.
  - `parseSTLManual`: Manual STL vertex parser.
- **Vertex Data**: `src/utils/geometry.ts`
  - `getShapePoints(type)`: Provides the raw 2D vertex arrays for manual triangulation.

---

## 🛠️ Switching Engines

The engine mode is managed globally in the application state and passed down through the following components:
1. `App.tsx`: Holds the `engineMode` state.
2. `Sidebar/EngineToggle.tsx`: UI component for switching (if implemented).
3. `MainScene.tsx`: Passes the mode to individual shapes.
4. `ShapeObject.tsx`: Consumes the mode to decide which rendering path to take.
