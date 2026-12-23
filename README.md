# Blossoms Global Map

Blossoms Global Map is an interactive globe for discovering changemakers, artists, and the ripple of support between them. Explore profiles on a 3D map, filter by location or Sustainable Development Goal, and follow connections across communities around the world.

## Features

- Interactive 3D globe built with MapLibre GL JS
- Changemaker and artist profile pins
- Ripple connections with optional supporter locations
- Filters for continent, country, city, keywords, and SDGs
- Hover cards and detail panels for map entries
- Zustand-powered map and filter state

## Technology

- React 19
- TypeScript
- Vite
- MapLibre GL JS
- D3 Geo
- Zustand
- Vitest

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm

### Install and run

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal. The map style is loaded from OpenFreeMap and requires a network connection.

### Other commands

```bash
npm run build
npm run lint
npx vitest run
npm run preview
```

## Data

The current application loads sample data from `src/api/mock.ts`. It contains 10 changemakers, 10 artists, and 25 ripple connections. All people, organisations, locations, and supporter points in the mock dataset are illustrative.

`src/api/data.ts` provides the `loadMapData()` boundary used by the application. It can later be replaced with a live API or database implementation without changing the map components.

## Project Structure

```text
src/
  api/          Data loading and mock data
  components/   Map UI, panels, filters, and cards
  lib/          Shared filtering utilities
  map/          MapLibre layers and interaction hooks
  store/        Zustand application state
  types.ts      Shared domain types
```
