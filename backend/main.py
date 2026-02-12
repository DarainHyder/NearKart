from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from dotenv import load_dotenv
import os

from app.routes import auth_routes, product_routes, order_routes, admin_routes
from app.database import engine, Base
from app import models  # noqa: F401  — ensures all models are registered

load_dotenv()

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Create tables on startup (safe — uses IF NOT EXISTS internally)
    Base.metadata.create_all(bind=engine)
    yield

app = FastAPI(
    title="NearKart API",
    description="Hyper-Local E-Commerce Platform API",
    version="1.0.0",
    lifespan=lifespan,
)

# CORS Configuration — accepts frontend URL from env
frontend_url = os.getenv("FRONTEND_URL", "http://localhost:5173")
origins = [
    frontend_url,
    "http://localhost:3000",
    "http://localhost:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth_routes.router)
app.include_router(product_routes.router)
app.include_router(order_routes.router)
app.include_router(admin_routes.router)

@app.get("/")
def root():
    return {
        "message": "Welcome to NearKart API",
        "version": "1.0.0",
        "docs": "/docs"
    }

@app.get("/health")
def health_check():
    return {"status": "healthy"}

if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("PORT", 8000))
    uvicorn.run("main:app", host="0.0.0.0", port=port, reload=True)
