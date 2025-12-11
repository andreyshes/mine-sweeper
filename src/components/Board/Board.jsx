// components/Board/Board.jsx
import React from "react";
import { useMinesweeper, DIFFICULTIES } from "../../hooks/useMinesweeper";
import Cell from "../Cell/Cell";
import "./Board.css";

export default function Board() {
	const [difficulty, setDifficulty] = React.useState("easy");

	const { board, flags, time, gameStatus, reveal, flag, resetGame, config } =
		useMinesweeper(difficulty);

	const remaining = config.mines - flags;

	return (
		<div className="board-container">
			<div className="difficulty-selector">
				{Object.keys(DIFFICULTIES).map((level) => (
					<button
						key={level}
						className={difficulty === level ? "active" : ""}
						onClick={() => setDifficulty(level)}
					>
						{level.toUpperCase()}
					</button>
				))}
			</div>

			<div className="game-header">
				<div className="counter">{remaining.toString().padStart(3, "0")}</div>

				<button className="reset-button" onClick={resetGame}>
					{gameStatus === "won" ? "😎" : gameStatus === "lost" ? "😵" : "🙂"}
				</button>

				<div className="counter">{time.toString().padStart(3, "0")}</div>
			</div>

			<div className="board">
				{board.map((row, r) => (
					<div key={r} className="board-row">
						{row.map((cell, c) => (
							<Cell
								key={`${r}-${c}`}
								cell={cell}
								onReveal={() => reveal(r, c)}
								onFlag={() => flag(r, c)}
							/>
						))}
					</div>
				))}
			</div>

			{gameStatus === "won" && (
				<div className="game-message win">🎉 YOU WON! 🎉</div>
			)}
			{gameStatus === "lost" && (
				<div className="game-message lose">💥 GAME OVER 💥</div>
			)}
		</div>
	);
}
