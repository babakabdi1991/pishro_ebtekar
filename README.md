# Chart Dashboard

A React application that loads chart data from `data.json` and displays it using D3.js. The app automatically detects chart types (single-series or multi-series) from the data format and renders them accordingly.

## Features

- **Automatic Chart Type Detection**: Detects single-series vs multi-series charts based on data format
- **Single-Series Charts**: Renders a single continuous line, skipping null values
- **Multi-Series Charts**: Renders three lines (blue, green, red) for different series, handling null values per series
- **Dynamic Loading**: Loads chart data from `public/data.json`
- **Responsive Design**: Clean, minimal UI with proper chart sizing

## Data Format

The application expects chart data in the following format:

```json
[
  {
    "title": "single series chart",
    "data": [[timestamp, value]]
  },
  {
    "title": "multi series chart", 
    "data": [[timestamp, [value1, value2, value3]]]
  }
]
```

### Chart Types

- **Single-series**: `value` is a single number (e.g., `[[53, -0.056], [58, null], [63, 0.112]]`)
- **Multi-series**: `value` is an array of 3 numbers (e.g., `[[0, [34, 45, 75]], [10, [53, 84, 34]]]`)

## Installation

```bash
pnpm install
```

## Development

```bash
pnpm start
```

The application will be available at `http://localhost:5173`

## Build

```bash
pnpm build
```

## Technologies Used

- React 19
- TypeScript
- D3.js for chart rendering
- Vite for build tooling
