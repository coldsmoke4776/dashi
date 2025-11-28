from pathlib import Path
from app.engines.stockfish_engine import StockfishEngine


engine_path = Path("/opt/homebrew/bin/stockfish")  # adjust if needed

engine = StockfishEngine(engine_path)
engine.start()

print("Engine started:", engine.engine is not None)
