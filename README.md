# FactWise Dashboard

A React dashboard built with **AG Grid** (client-side) and a black/white/gray theme.

## Project structure

```
Factwise-app/
├── constants/
│   └── assessment_data.json    # Sample employee dataset (20 rows)
├── src/
│   ├── components/
│   │   ├── Dashboard/          # Main dashboard layout and composition
│   │   ├── EmployeeGrid/       # AG Grid table (reusable)
│   │   ├── Header/             # App header
│   │   ├── StatsCards/         # Summary stat cards
│   │   └── index.js            # Component barrel exports
│   ├── hooks/
│   │   └── useEmployees.js     # Data loading hook (reusable)
│   ├── styles/
│   │   ├── variables.css       # Design tokens (colors, spacing, typography)
│   │   └── global.css          # Base and utility styles
│   ├── utils/
│   │   ├── formatters.js       # Shared value formatters (currency, date, etc.)
│   │   └── columnDefs.js       # AG Grid column definitions (stable, reusable)
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css               # Imports global styles
├── index.html
└── package.json
```

## Run

- **Dev:** `npm run dev`
- **Build:** `npm run build`
- **Preview build:** `npm run preview`

## Tech

- React 19 + Vite
- AG Grid (ag-grid-react, ag-grid-community)
- CSS variables for theming; components use co-located CSS and shared `variables.css` for reuse.
