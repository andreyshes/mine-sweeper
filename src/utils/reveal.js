// utils/reveal.js
export default function revealFloodFill(board, row, col) {
	const newBoard = board.map((r) => r.map((c) => ({ ...c })));

	const queue = [{ row, col }];
	const seen = new Set();

	while (queue.length) {
		const { row, col } = queue.shift();
		const key = `${row}-${col}`;

		if (seen.has(key)) continue;
		seen.add(key);

		const cell = newBoard[row][col];
		if (cell.isRevealed || cell.isFlagged) continue;

		cell.isRevealed = true;

		if (cell.neighborMines === 0 && !cell.isMine) {
			for (let dr = -1; dr <= 1; dr++) {
				for (let dc = -1; dc <= 1; dc++) {
					if (dr === 0 && dc === 0) continue;
					const nr = row + dr;
					const nc = col + dc;
					if (newBoard[nr]?.[nc]) queue.push({ row: nr, col: nc });
				}
			}
		}
	}

	return newBoard;
}
