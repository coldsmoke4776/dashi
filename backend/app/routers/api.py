from fastapi import APIRouter
from app.routers.chess import router as chess_router
from app.routers.analysis import router as analysis_router

api_router = APIRouter(
    prefix = "/api",
    tags = ["api router"]
)

api_router.include_router(analysis_router)
api_router.include_router(chess_router)

@api_router.get("/health")
def api_health():
    return{"status" : "api router ready"}



