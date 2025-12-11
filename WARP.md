# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

A classic Minesweeper game built with React 19 and Vite. The game implements three difficulty levels with complete win/loss detection, flagging, and cascade reveal mechanics.

## Development Commands

### Essential Commands
- `npm run dev` - Start development server at http://localhost:5173/
- `npm run build` - Build for production (outputs to `dist/`)
- `npm run lint` - Run ESLint on the codebase
- `npm run preview` - Preview production build locally

### Common Tasks
- **Testing changes**: No test framework is configured. Test manually via `npm run dev`
- **Code quality**: Run `npm run lint` before committing

## Architecture

### Component Hierarchy
```
App (src/App.jsx)
└── Board (src/components/Board.jsx) - Main game controller
    └── Cell (src/components/Cell.jsx) - Individual cell renderer
```

### State Management
All game state lives in the `Board` component:
- `board`: 2D array of cell objects (structure defined by gameLogic.js)
- `gameStatus`: 'playing' | 'won' | 'lost'
- `difficulty`: 'easy' | 'medium' | 'hard'
- `flagCount`: Number of flags placed
- `time`: Game timer in seconds
- `timerRunning`: Timer active state

### Cell Object Structure
Each cell in the board array contains:
```javascript
{
  isMine: boolean,
  isRevealed: boolean,
  isFlagged: boolean,
  neighborMines: number // 0-8
}
```

### Game Logic (src/utils/gameLogic.js)
Pure functions that handle board operations:
- `createBoard(rows, cols, numMines)` - Initialize board with random mine placement
- `revealCell(board, row, col)` - Reveal cell with recursive cascade for empty cells
- `toggleFlag(board, row, col)` - Toggle flag on/off
- `checkWin(board)` - Check if all non-mine cells revealed
- `revealAllMines(board)` - Show all mines (game over)

**Important**: All game logic functions return NEW board arrays (immutable pattern). Never mutate the board directly.

### Event Flow
1. Cell click → Board.handleCellClick → revealCell → update state
2. Right click → Board.handleCellRightClick → toggleFlag → update flag count
3. First click starts timer
4. After each move, checkWin determines if game is won
5. Mine click triggers revealAllMines and sets gameStatus to 'lost'

### Difficulty Configurations
Defined in `Board.jsx` DIFFICULTIES constant:
- Easy: 9×9 grid, 10 mines
- Medium: 16×16 grid, 40 mines
- Hard: 16×30 grid, 99 mines

### Styling
- Component-specific CSS lives alongside components (Board.css, Cell.css)
- Number colors are defined in Cell.css using `data-mines` attribute
- Global styles in index.css and App.css

## Code Patterns

### Immutable Updates
Always create new board arrays when modifying state:
```javascript
const newBoard = board.map(r => r.map(c => ({ ...c })));
```

### Recursive Cascade
The `revealCell` function recursively reveals neighbors when a cell has no adjacent mines. The recursion merges results by copying the entire board state back after each recursive call.

### Component Props
- Cell component receives cell object + callbacks (onLeftClick, onRightClick)
- Cell prevents default context menu and handles both click types
- Cell renders differently based on revealed/flagged/mine state
