"""API routes for data upload and analysis."""

from fastapi import APIRouter, UploadFile, File
from backend.services.data_processing import DataProcessor
from backend.utils.helpers import format_success_response, format_error_response

router = APIRouter(prefix="/api", tags=["data"])

# Global data processor instance
data_processor = DataProcessor()


# @router.post("/upload")
# async def upload_dataset(file: UploadFile = File(...)):
#     """Upload CSV or Excel dataset."""
#     try:
#         if file.filename == '':
#             raise ValueError("No file selected")
        
#         # Read file content
#         content = await file.read()
        
#         # Load file
#         result = data_processor.load_file(content, file.filename)
        
#         if "error" in result:
#             raise ValueError(result["error"])
        
#         # Detect schema automatically
#         schema = data_processor.detect_schema()
        
#         return format_success_response({
#             "file": file.filename,
#             "rows": result["rows"],
#             "columns": result["columns"],
#             "schema": schema
#         })
    
#     except Exception as e:
#         return format_error_response(str(e))


@router.get("/data-overview")
async def get_data_overview():
    """Get overview of uploaded dataset."""
    try:
        overview = data_processor.get_data_overview()
        if "error" in overview:
            raise ValueError(overview["error"])
        return format_success_response(overview)
    except Exception as e:
        return format_error_response(str(e))


@router.post("/preprocess")
async def preprocess_data(params: dict):
    """Preprocess dataset."""
    try:
        date_col = params.get("date_column")
        target_col = params.get("target_column")
        categorical_cols = params.get("categorical_columns", [])
        
        if not date_col or not target_col:
            raise ValueError("date_column and target_column are required")
        
        # Preprocess
        result = data_processor.preprocess(date_col, target_col)
        if "error" in result:
            raise ValueError(result["error"])
        
        # Encode categorical variables
        encode_result = data_processor.encode_categorical(categorical_cols)
        if "error" in encode_result:
            raise ValueError(encode_result["error"])
        
        return format_success_response({
            "preprocessing": result,
            "encoding": encode_result
        })
    
    except Exception as e:
        return format_error_response(str(e))
