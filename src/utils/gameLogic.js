// Create initial board with given dimensions and mines
export const createBoard = (rows, cols, numMines) => {
	const board = Array(rows)
		.fill(null)
		.map(() =>
			Array(cols)
				.fill(null)
				.map(() => ({
					isMine: false,
					isRevealed: false,
					isFlagged: false,
					neighborMines: 0,
				}))
		);

	// Place mines randomly
	let minesPlaced = 0;
	while (minesPlaced < numMines) {
		const row = Math.floor(Math.random() * rows);
		const col = Math.floor(Math.random() * cols);

		if (!board[row][col].isMine) {
			board[row][col].isMine = true;
			minesPlaced++;
		}
	}

	// Calculate neighbor mines for each cell
	for (let row = 0; row < rows; row++) {
		for (let col = 0; col < cols; col++) {
			if (!board[row][col].isMine) {
				board[row][col].neighborMines = countNeighborMines(board, row, col);
			}
		}
	}

	return board;
};

// Count mines in neighboring cells
const countNeighborMines = (board, row, col) => {
	const rows = board.length;
	const cols = board[0].length;
	let count = 0;

	for (let i = -1; i <= 1; i++) {
		for (let j = -1; j <= 1; j++) {
			if (i === 0 && j === 0) continue;

			const newRow = row + i;
			const newCol = col + j;

			if (
				newRow >= 0 &&
				newRow < rows &&
				newCol >= 0 &&
				newCol < cols &&
				board[newRow][newCol].isMine
			) {
				count++;
			}
		}
	}

	return count;
};

// Reveal a cell and cascade if it has no neighbor mines
export const revealCell = (board, row, col) => {
	const newBoard = board.map((r) => r.map((c) => ({ ...c })));

	if (
		row < 0 ||
		row >= newBoard.length ||
		col < 0 ||
		col >= newBoard[0].length ||
		newBoard[row][col].isRevealed ||
		newBoard[row][col].isFlagged
	) {
		return newBoard;
	}

	newBoard[row][col].isRevealed = true;

	// If cell has no neighbor mines, reveal all neighbors recursively
	if (newBoard[row][col].neighborMines === 0 && !newBoard[row][col].isMine) {
		for (let i = -1; i <= 1; i++) {
			for (let j = -1; j <= 1; j++) {
				if (i === 0 && j === 0) continue;
				const newRow = row + i;
				const newCol = col + j;
				if (
					newRow >= 0 &&
					newRow < newBoard.length &&
					newCol >= 0 &&
					newCol < newBoard[0].length &&
					!newBoard[newRow][newCol].isRevealed
				) {
					const cascaded = revealCell(newBoard, newRow, newCol);
					for (let r = 0; r < newBoard.length; r++) {
						for (let c = 0; c < newBoard[0].length; c++) {
							newBoard[r][c] = cascaded[r][c];
						}
					}
				}
			}
		}
	}

	return newBoard;
};

// Toggle flag on a cell
export function toggleFlag(board, row, col) {
	const newBoard = board.map((r) => r.map((c) => ({ ...c })));
	const cell = newBoard[row][col];

	if (cell.isRevealed) return { newBoard, flagDelta: 0 };

	cell.isFlagged = !cell.isFlagged;
	return { newBoard, flagDelta: cell.isFlagged ? +1 : -1 };
}

export function checkWin(board) {
	return board.every((row) =>
		row.every((cell) => (cell.isMine ? true : cell.isRevealed))
	);
}

// Check if game is won
export const checkWin = (board) => {
	for (let row = 0; row < board.length; row++) {
		for (let col = 0; col < board[0].length; col++) {
			const cell = board[row][col];
			// All non-mine cells must be revealed
			if (!cell.isMine && !cell.isRevealed) {
				return false;
			}
		}
	}
	return true;
};

// Reveal all mines (for game over)
export const revealAllMines = (board) => {
	return board.map((row) =>
		row.map((cell) => ({
			...cell,
			isRevealed: cell.isMine ? true : cell.isRevealed,
		}))
	);
};
