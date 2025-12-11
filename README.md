# 💣 Minesweeper

A classic Minesweeper game built with React and Vite.

## Features

- **Three Difficulty Levels**:
  - Easy: 9x9 grid with 10 mines
  - Medium: 16x16 grid with 40 mines
  - Hard: 16x30 grid with 99 mines

- **Classic Gameplay**:
  - Left click to reveal cells
  - Right click to flag potential mines
  - Automatic cascade reveal for empty cells
  - Win/loss detection

- **Game Stats**:
  - Mine counter showing remaining mines
  - Timer tracking game duration
  - Reset button with emoji status indicator

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Running the Game

Start the development server:
```bash
npm run dev
```

The game will be available at `http://localhost:5173/`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## How to Play

1. **Start the Game**: Click on any cell to begin
2. **Reveal Cells**: Left-click on cells to reveal them
3. **Flag Mines**: Right-click on cells to flag them as mines
4. **Win Condition**: Reveal all non-mine cells
5. **Lose Condition**: Click on a mine

### Number Colors

Each number indicates how many mines are adjacent to that cell:
- 1: Blue
- 2: Green
- 3: Red
- 4: Dark Blue
- 5: Dark Red
- 6: Cyan
- 7: Black
- 8: Gray

## Technologies Used

- React 18
- Vite
- CSS3

## Project Structure

```
src/
├── components/
│   ├── Board.jsx       # Main game board component
│   ├── Board.css       # Board styling
│   ├── Cell.jsx        # Individual cell component
│   └── Cell.css        # Cell styling
├── utils/
│   └── gameLogic.js    # Game logic utilities
├── App.jsx             # Main app component
├── App.css             # App styling
├── index.css           # Global styles
└── main.jsx            # Entry point
```

## License

MIT
