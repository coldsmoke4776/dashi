import chess
from fastapi import APIRouter
from pydantic import BaseModel
from pathlib import Path
from app.engines.stockfish_engine import StockfishEngine
import ollama


# ---------------------------------------------------------
# STOCKFISH INIT
# ---------------------------------------------------------
engine_path = Path("/opt/homebrew/bin/stockfish")
engine = StockfishEngine(engine_path)
engine.start()

router = APIRouter(prefix="/analysis", tags=["analysis"])


# ---------------------------------------------------------
# HELPERS
# ---------------------------------------------------------
def is_valid_fen(fen: str) -> bool:
    try:
        chess.Board(fen)
        return True
    except Exception:
        return False


# ---------------------------------------------------------
# MODELS
# ---------------------------------------------------------
class BestMoveRequest(BaseModel):
    fen: str | None = None
    moves: list[str] | None = None
    depth: int = 16


class ExplainRequest(BaseModel):
    fen: str
    move_san: str
    from_: str
    to: str
    piece: str
    color: str
    captured: str | None = None


# ---------------------------------------------------------
# BEST MOVE (STOCKFISH)
# ---------------------------------------------------------
@router.post("/best-move")
def analyze_position(req: BestMoveRequest):

    # Handle standard / startpos
    if req.fen == "startpos":
        fen = chess.STARTING_FEN
    elif req.fen:
        fen = req.fen
    else:
        fen = None

    if fen and not is_valid_fen(fen):
        return {"error": "Invalid FEN provided."}

    if fen:
        engine.set_position(fen=fen)
    elif req.moves:
        engine.set_position(moves=req.moves)
    else:
        engine.set_position(fen=chess.STARTING_FEN)

    best_move = engine.get_best_move(depth=req.depth)
    return {"best_move": best_move}


# ---------------------------------------------------------
# EXPLAIN MOVE (LLM)
# ---------------------------------------------------------
@router.post("/explain")
async def explain_move(req: ExplainRequest):

    prompt = f"""
You are a precise chess move explainer.
You will be given structured data and must ONLY use that data.

MOVE:
- SAN: {req.move_san}
- Piece: {req.piece}
- Color: {req.color}
- From: {req.from_}
- To: {req.to}
- Capture: {"yes" if req.captured else "no"}
- Captured piece: {req.captured or "none"}

Write one short, factual paragraph explaining only what is given.
No guessing. No strategy. No theory. No embellishment.
"""

    try:
        response = ollama.generate(
            model="qwen2.5:1.5b",
            prompt=prompt,
            options={"temperature": 0.1}
        )
        explanation = response["response"].strip()
        return {"explanation": explanation}

    except Exception as e:
        return {"error": f"LLM error: {str(e)}"}
