"""API routes for insights and recommendations."""

from fastapi import APIRouter
from backend.services.insights import InsightsEngine
from backend.services.data_processing import DataProcessor
from backend.utils.helpers import format_success_response, format_error_response

router = APIRouter(prefix="/api", tags=["insights"])

# Global data processor
data_processor = DataProcessor()


@router.get("/insights")
async def get_insights():
    """Generate insights and recommendations."""
    try:
        df = data_processor.get_processed_data()
        
        if df is None or len(df) == 0:
            raise ValueError("No data available. Upload and preprocess data first.")
        
        target_col = data_processor.target_column
        date_col = data_processor.date_column
        
        if not target_col or not date_col:
            raise ValueError("Target and date columns not identified")
        
        # Generate insights
        engine = InsightsEngine(df, target_col, date_col)
        all_insights = engine.get_all_insights()
        
        return format_success_response(all_insights)
    
    except Exception as e:
        return format_error_response(str(e))


@router.get("/recommendations")
async def get_recommendations():
    """Get business recommendations."""
    try:
        df = data_processor.get_processed_data()
        
        if df is None or len(df) == 0:
            raise ValueError("No data available")
        
        target_col = data_processor.target_column
        date_col = data_processor.date_column
        
        engine = InsightsEngine(df, target_col, date_col)
        recommendations = engine.generate_recommendations()
        
        return format_success_response({
            "recommendations": recommendations,
            "count": len(recommendations)
        })
    
    except Exception as e:
        return format_error_response(str(e))
