import { useState } from "react";
import { Chess } from "chess.js";
import { Chessboard } from "react-chessboard";
import "./App.css";

export default function App() {
  const BEST_MOVE_URL = "http://127.0.0.1:8000/api/analysis/best-move";
  const EXPLAIN_URL = "http://127.0.0.1:8000/api/analysis/explain";


  const [game, setGame] = useState(new Chess());
  const [explanation, setExplanation] = useState("—");
  const [bestMove, setBestMove] = useState(null);
  const [capturedWhite, setCapturedWhite] = useState([]);
  const [capturedBlack, setCapturedBlack] = useState([]);
  const [arrows, setArrows] = useState([]);


  // Safely clone game state
  function safeGame(fn) {
    const newGame = new Chess();
    newGame.loadPgn(game.pgn());
    fn(newGame);
    setGame(newGame);
  }
  

  // Piece drop handler
  const onDrop = (from, to) => {
    let move = null;

    safeGame((g) => {
      move = g.move({ from, to, promotion: "q" });
    });

    if (!move) return false;

    // highlight last move
    setArrows([[move.from, move.to]]);


    // Track captures
    if (move.captured) {
      if (move.color === "w") {
        setCapturedWhite((prev) => [...prev, move.captured]);
      } else {
        setCapturedBlack((prev) => [...prev, move.captured]);
      }
    }

    // Clear explanation / best move
    setExplanation("—");
    setBestMove(null);

    return true;
  };

  // Reset everything
  const resetBoard = () => {
    setGame(new Chess());
    setExplanation("—");
    setBestMove(null);
    setCapturedWhite([]);
    setCapturedBlack([]);
    setArrows([]);
  };
  

  // Fetch best move from backend
  const fetchBestMove = async () => {
    try {
      const res = await fetch(BEST_MOVE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fen: game.fen(),
          depth: 14,
        }),
      });

      const data = await res.json();
      setBestMove(data.best_move || "No move found");
      // highlight suggested move from best move
      if (data.best_move && data.best_move.length === 4) {
        const from = data.best_move.slice(0, 2);
        const to = data.best_move.slice(2, 4);
        setArrows([[from, to]]);
      }
    } catch {
      setBestMove("Error contacting backend.");
    }
  };

  // Explain last move (LLM)
  const explainLastMove = async () => {
    const history = game.history({ verbose: true });
    if (history.length === 0) {
      setExplanation("No moves to explain.");
      return;
    }

    const last = history[history.length - 1];

    const payload = {
      fen: game.fen(),
      move_san: last.san,
      from_: last.from,
      to: last.to,
      piece: last.piece.toUpperCase(),
      captured: last.captured ? last.captured.toUpperCase() : null,
      color: last.color === "w" ? "white" : "black",
    };

    try {
      const res = await fetch(EXPLAIN_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      setExplanation(data.explanation || "No explanation returned.");
    } catch {
      setExplanation("Error contacting backend.");
    }
  };

  // ---- Render Move List (Paired Moves 1.e4 e5) ----
  // === RENDER MOVE LIST ================================================================
const verbose = game.history({ verbose: true });

// Group moves into full turns: [[whiteMove, blackMove], ...]
const grouped = [];
for (let i = 0; i < verbose.length; i += 2) {
  grouped.push([verbose[i], verbose[i + 1]]);
}

const moveList = grouped.length ? (
  grouped.map((pair, i) => (
    <div key={i} className="move-line">
      <span className="move-num">{i + 1}.</span>

      {/* White move */}
      <span>{pair[0]?.san || ""}</span>

      {/* Black move */}
      <span style={{ marginLeft: "12px" }}>
        {pair[1]?.san || ""}
      </span>
    </div>
  ))
) : (
  "—"
);


  // Display captured pieces
  const icons = {
    p: "♟︎",
    n: "♞",
    b: "♝",
    r: "♜",
    q: "♛",
    k: "♚",
  };

  const whiteCaps = capturedWhite.map((p, i) => (
    <span key={i} className="captured-piece">{icons[p]}</span>
  ));

  const blackCaps = capturedBlack.map((p, i) => (
    <span key={i} className="captured-piece">{icons[p]}</span>
  ));

  return (
    <div className="app-container">

      {/* SIDEBAR */}
      <div className="sidebar">
        <div className="title neonYellow">何故こんなに難しい？</div>

        <div className="tagline">🍥 Dashi: Your ramen-flavored chess tutor.</div>

        <button className="umami-button" onClick={explainLastMove}>
          🍥 Have Dashi Explain The Last Move
        </button>

        <button className="umami-button secondary" onClick={fetchBestMove}>
          🍜 What Would FishStock Do Next?
        </button>

        <button className="umami-button secondary" onClick={resetBoard}>
          ♻️ Reset Board
        </button>

        <h2 className="neonYellow">Historical Move List</h2>
        <div className="moves-list">
          {grouped.length === 0 && "—"}

          {grouped.map((pair, i) => (
            <div key={i} className="move-line">
              <span className="move-num">{i + 1}.</span>

              {/* white move */}
              <span>{pair[0]?.san || ""}</span>

              {/* black move */}
              <span style={{ marginLeft: "12px" }}>
                {pair[1]?.san || ""}
              </span>
            </div>
          ))}
        </div>



        <h2 className="neonYellow">Captured by White</h2>
        <div className="captured-container">{whiteCaps.length ? whiteCaps : "—"}</div>

        <h2 className="neonYellow">Captured by Black</h2>
        <div className="captured-container">{blackCaps.length ? blackCaps : "—"}</div>

      </div>

      {/* BOARD */}
      <div className="board-wrapper">
        <div className="board-frame">
        <Chessboard
          position={game.fen()}
          onPieceDrop={onDrop}
          boardWidth={600}
          animationDuration={150}
          customArrows={arrows}
        />
        </div>
      </div>

      {/* OUTPUT */}
      <div className="wisdom-box">
        <h2 className="neonYellow">Dashi Says:</h2>
        <p>{explanation}</p>
        {bestMove && (
          <p>
            <strong>Best Move:</strong> {bestMove}
          </p>
        )}
      </div>
    </div>
  );
}
