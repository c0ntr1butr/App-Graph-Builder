# Frontend Intern Task - App Graph Builder

A React + TypeScript + Vite application for visualizing application service graphs using ReactFlow.

## Tech Stack

* React
* TypeScript
* Vite
* ReactFlow (@xyflow/react)
* TanStack Query
* Zustand
* Tailwind CSS
* shadcn/ui-style components
* Mock APIs

## Features

* App list with mock API loading and error states
* ReactFlow graph canvas with service nodes and edges
* Drag, zoom, pan, fit view, and delete nodes
* Service node inspector with Config and Runtime tabs
* Editable node name, description, and CPU limit
* Synced CPU slider and number input
* Zustand state management for selected app, selected node, active inspector tab, and mobile panel state
* Responsive mobile drawer for the right panel
* Production build support

## Run Locally

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal.

## Build

```bash
npm run build
```

## Preview Production Build

```bash
npm run preview
```

## Mock API

The project uses local mock APIs for:

* Fetching apps
* Fetching app graph data
* Simulating loading states
* Simulating error states

## Project Structure

```txt
src/
  components/
    apps/
    canvas/
    inspector/
    layout/
    ui/
  hooks/
  mocks/
  store/
  types/
  lib/
```

## Notes

This project was built as part of a frontend technical assessment. It focuses on clean component structure, strict TypeScript, ReactFlow interactions, mock API integration, responsive layout, and state management.
