// hooks/useMinesweeper.js
import { useState, useEffect, useCallback } from "react";
import { createBoard, toggleFlag, checkWin } from "../utils/board";
import revealFloodFill from "../utils/reveal";

export const DIFFICULTIES = {
	easy: { rows: 9, cols: 9, mines: 10 },
	medium: { rows: 16, cols: 16, mines: 40 },
	hard: { rows: 16, cols: 30, mines: 99 },
};

export function useMinesweeper(difficulty) {
	const config = DIFFICULTIES[difficulty];
	const [board, setBoard] = useState([]);
	const [gameStatus, setGameStatus] = useState("playing");
	const [flags, setFlags] = useState(0);
	const [time, setTime] = useState(0);
	const [running, setRunning] = useState(false);

	// Initialize game
	const resetGame = useCallback(() => {
		setBoard(createBoard(config.rows, config.cols, config.mines));
		setFlags(0);
		setGameStatus("playing");
		setTime(0);
		setRunning(false);
	}, [difficulty]);

	useEffect(() => {
		resetGame();
	}, [resetGame]);

	// Timer
	useEffect(() => {
		if (!running || gameStatus !== "playing") return;

		const timer = setInterval(() => setTime((t) => t + 1), 1000);
		return () => clearInterval(timer);
	}, [running, gameStatus]);

	const reveal = (row, col) => {
		if (gameStatus !== "playing") return;

		if (!running) setRunning(true);

		const cell = board[row][col];
		if (cell.isMine) {
			setGameStatus("lost");
			setRunning(false);
			setBoard((prev) =>
				prev.map((r) =>
					r.map((c) => ({ ...c, isRevealed: c.isMine ? true : c.isRevealed }))
				)
			);
			return;
		}

		const newBoard = revealFloodFill(board, row, col);
		setBoard(newBoard);

		if (checkWin(newBoard)) {
			setGameStatus("won");
			setRunning(false);
		}
	};

	const flag = (row, col) => {
		if (gameStatus !== "playing") return;

		const { newBoard, flagDelta } = toggleFlag(board, row, col);
		setBoard(newBoard);
		setFlags((f) => f + flagDelta);
	};

	return {
		board,
		flags,
		time,
		gameStatus,
		resetGame,
		reveal,
		flag,
		config,
	};
}
