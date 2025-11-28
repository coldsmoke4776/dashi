from fastapi import FastAPI
from app.routers.api import api_router as api_router
from fastapi.middleware.cors import CORSMiddleware


def create_app() -> FastAPI:
    app = FastAPI()
    app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],      # allow React
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
    app.include_router(api_router)

    @app.get("/")
    def root():
        return {"message" : "Pinpoint backend is running"}

    return app

app = create_app()