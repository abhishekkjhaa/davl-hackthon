"""Main FastAPI application."""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from backend.routes import data, model, insights
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Create FastAPI app
app = FastAPI(
    title="Retail Sales Forecasting API",
    description="End-to-end retail sales forecasting and analysis platform",
    version="1.0.0"
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routes
app.include_router(data.router)
app.include_router(model.router)
app.include_router(insights.router)


@app.get("/")
async def root():
    """Root endpoint."""
    return {
        "message": "Retail Sales Forecasting API",
        "version": "1.0.0",
        "endpoints": {
            "upload": "POST /api/upload",
            "data_overview": "GET /api/data-overview",
            "preprocess": "POST /api/preprocess",
            "train": "POST /api/train",
            "forecast": "POST /api/forecast",
            "metrics": "GET /api/metrics",
            "insights": "GET /api/insights",
            "recommendations": "GET /api/recommendations"
        }
    }


@app.get("/health")
async def health_check():
    """Health check endpoint."""
    return {"status": "healthy"}


@app.exception_handler(Exception)
async def global_exception_handler(request, exc):
    """Global exception handler."""
    logger.error(f"Error: {str(exc)}")
    return JSONResponse(
        status_code=500,
        content={"error": "Internal server error", "detail": str(exc)}
    )


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
