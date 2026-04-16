"""API routes for model training and forecasting."""

from fastapi import APIRouter
from backend.services.model import SalesForecaster
from backend.services.feature_engineering import FeatureEngineer
from backend.services.data_processing import DataProcessor
from backend.utils.helpers import format_success_response, format_error_response
from typing import Dict

router = APIRouter(prefix="/api", tags=["model"])

# Global instances
data_processor = DataProcessor()
forecaster = SalesForecaster()


@router.post("/train")
async def train_model(params: Dict):
    """Train forecasting models."""
    try:
        # Get parameters
        feature_cols = params.get("feature_columns")
        target_col = params.get("target_column")
        date_col = params.get("date_column")
        test_size = params.get("test_size", 0.2)
        
        if not feature_cols or not target_col:
            raise ValueError("feature_columns and target_column are required")
        
        # Get processed data
        df = data_processor.get_processed_data()
        if df is None or len(df) == 0:
            raise ValueError("No processed data available. Upload and preprocess data first.")
        
        # Prepare data
        prep_result = forecaster.prepare_data(df, feature_cols, target_col, date_col, test_size)
        if "error" in prep_result:
            raise ValueError(prep_result["error"])
        
        # Train models
        xgb_result = forecaster.train_xgboost()
        if "error" in xgb_result:
            raise ValueError(xgb_result["error"])
        
        lr_result = forecaster.train_linear_regression()
        if "error" in lr_result:
            raise ValueError(lr_result["error"])
        
        return format_success_response({
            "xgboost": xgb_result,
            "linear_regression": lr_result,
            "message": "Models trained successfully"
        })
    
    except Exception as e:
        return format_error_response(str(e))


@router.get("/metrics")
async def get_model_metrics():
    """Get model evaluation metrics."""
    try:
        metrics = forecaster.get_metrics()
        if not metrics:
            raise ValueError("No metrics available. Train models first.")
        return format_success_response(metrics)
    except Exception as e:
        return format_error_response(str(e))


@router.post("/forecast")
async def forecast_sales(params: Dict):
    """Generate sales forecast for future days."""
    try:
        days_ahead = params.get("days_ahead", 30)
        
        if not isinstance(days_ahead, int) or days_ahead <= 0:
            raise ValueError("days_ahead must be a positive integer")
        
        if forecaster.xgboost_model is None:
            raise ValueError("Model not trained. Train model first.")
        
        result = forecaster.forecast(days_ahead)
        
        if "error" in result:
            raise ValueError(result["error"])
        
        return format_success_response(result)
    
    except Exception as e:
        return format_error_response(str(e))
