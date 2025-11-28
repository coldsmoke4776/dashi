from fastapi import APIRouter

router = APIRouter(
    prefix = "/chess",
    tags=["chess"]
)

@router.get("/health")
def chess_health():
    return {"status" : "chess router ready"}