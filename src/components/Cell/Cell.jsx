// components/Cell/Cell.jsx
import React from "react";
import "./Cell.css";

const Cell = React.memo(({ cell, onReveal, onFlag }) => {
	const handleLeft = (e) => {
		e.preventDefault();
		if (!cell.isRevealed && !cell.isFlagged) onReveal();
	};

	const handleRight = (e) => {
		e.preventDefault();
		if (!cell.isRevealed) onFlag();
	};

	const content = cell.isFlagged
		? "🚩"
		: !cell.isRevealed
		? ""
		: cell.isMine
		? "💣"
		: cell.neighborMines || "";

	return (
		<div
			className={`cell ${cell.isRevealed ? "revealed" : ""} ${
				cell.isMine && cell.isRevealed ? "mine" : ""
			}`}
			onClick={handleLeft}
			onContextMenu={handleRight}
			data-mines={
				cell.isRevealed && !cell.isMine ? cell.neighborMines : undefined
			}
		>
			{content}
		</div>
	);
});

export default Cell;
