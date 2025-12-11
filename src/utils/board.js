// utils/board.js
export function createBoard(rows, cols, mines) {
	const board = Array.from({ length: rows }, () =>
		Array.from({ length: cols }, () => ({
			isMine: false,
			isRevealed: false,
			isFlagged: false,
			neighborMines: 0,
		}))
	);

	// Place mines
	let placed = 0;
	while (placed < mines) {
		const r = Math.floor(Math.random() * rows);
		const c = Math.floor(Math.random() * cols);
		if (!board[r][c].isMine) {
			board[r][c].isMine = true;
			placed++;
		}
	}

	// Count neighbors
	const dirs = [-1, 0, 1];
	const inBounds = (r, c) => r >= 0 && r < rows && c >= 0 && c < cols;

	board.forEach((row, r) =>
		row.forEach((cell, c) => {
			if (!cell.isMine) {
				cell.neighborMines = dirs
					.flatMap((dr) =>
						dirs.map((dc) => ({
							r: r + dr,
							c: c + dc,
						}))
					)
					.filter((pos) => {
						if (pos.r === r && pos.c === c) return false;
						return inBounds(pos.r, pos.c) && board[pos.r][pos.c].isMine;
					}).length;
			}
		})
	);

	return board;
}
export function checkWin(board) {
	return board.every((row) =>
		row.every((cell) => (cell.isMine ? true : cell.isRevealed))
	);
}

export function toggleFlag(board, row, col) {
	const newBoard = board.map((r) => r.map((c) => ({ ...c })));
	const cell = newBoard[row][col];

	if (cell.isRevealed) return { newBoard, flagDelta: 0 };

	cell.isFlagged = !cell.isFlagged;
	return { newBoard, flagDelta: cell.isFlagged ? 1 : -1 };
}
