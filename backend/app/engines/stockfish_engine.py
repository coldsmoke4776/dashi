from copyreg import constructor
import chess 
import chess.engine
from pathlib import Path

#declares a blueprint for objects of type StockfishEngine.
class StockfishEngine:
    #def defines function, init is constructor
    #self is instance youre building, engine_path is a parameter with :Path as a type hint that it should be a Path object
    def __init__(self, engine_path: Path):
        self.engine_path = engine_path
        self.engine = None

    def start(self):
        self.engine = chess.engine.SimpleEngine.popen_uci(str(self.engine_path))

    def send_command(self, command: str) -> None:
        if not self.engine:
            raise RuntimeError("Engine not started.")
        
        self.engine.stdin.write((command + '\n').encode('utf-8'))
        self.engine.stdin.flush()

    def set_position(self, moves=None, fen=None):
        if fen:
            self.board = chess.Board(fen)
        else:
            self.board = chess.Board()
            if moves:
                for move in moves:
                    self.board.push_uci(move)
    
    def get_best_move(self, depth: int = 12) -> str:
        if not self.engine:
            raise RuntimeError("Engine not started")

        result = self.engine.analyse(self.board, chess.engine.Limit(depth=depth))
        best_move = result["pv"][0]   # principle variation = best line
        return best_move.uci()

    def stop(self):
        if self.engine:
            self.engine.quit()

    def get_evaluation(self, depth: int=12, pov: chess.Color = chess.WHITE) -> int:
        result = self.engine.analyze(self.board, chess.engine.Limit(depth=depth))
        score_obj = result["score"]
        eval_cp = score_obj.pov(pov).score(mate_score = 100000)
        return eval_cp






