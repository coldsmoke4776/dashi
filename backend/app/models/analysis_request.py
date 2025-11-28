from pydantic import BaseModel
from typing import List, Optional

class AnalysisRequest(BaseModel):
    fen:Optional[str] = None
    moves:Optional[list[str]] = None
    depth: int = 12
    candidate_move: Optional[str] = None