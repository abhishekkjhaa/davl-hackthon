"""Data processing module for retail sales data."""

import pandas as pd
import numpy as np
from datetime import datetime, timedelta
from pathlib import Path
import io
from typing import Tuple, Dict, List, Optional


class DataProcessor:
    """Handle data upload, validation, and preprocessing."""
    
    def __init__(self):
        self.df = None
        self.date_column = None
        self.target_column = None
        self.categorical_columns = []
        self.original_columns = []
        
    def load_file(self, file_content: bytes, filename: str) -> Dict:
        """Load CSV or Excel file."""
        try:
            if filename.endswith('.csv'):
                self.df = pd.read_csv(io.BytesIO(file_content))
            elif filename.endswith(('.xlsx', '.xls')):
                self.df = pd.read_excel(io.BytesIO(file_content))
            else:
                return {"error": "Unsupported file format. Use CSV or Excel."}
            
            self.original_columns = self.df.columns.tolist()
            return {"success": True, "rows": len(self.df), "columns": len(self.df.columns)}
        except Exception as e:
            return {"error": f"Failed to load file: {str(e)}"}
    
    def detect_schema(self) -> Dict:
        """Auto-detect schema: date, target, and categorical columns."""
        if self.df is None:
            return {"error": "No data loaded"}
        
        detection = {
            "date_column": None,
            "target_column": None,
            "categorical_columns": [],
            "numeric_columns": []
        }
        
        # Detect date column
        for col in self.df.columns:
            if self.df[col].dtype == 'object':
                try:
                    pd.to_datetime(self.df[col])
                    if detection["date_column"] is None:
                        detection["date_column"] = col
                except:
                    pass
        
        # Detect target column (Sales, Revenue, Amount, etc.)
        target_keywords = ['sales', 'revenue', 'amount', 'total', 'quantity']
        for col in self.df.columns:
            col_lower = col.lower()
            for keyword in target_keywords:
                if keyword in col_lower:
                    detection["target_column"] = col
                    break
            if detection["target_column"]:
                break
        
        # If no target found, use first numeric column
        if not detection["target_column"]:
            for col in self.df.columns:
                if pd.api.types.is_numeric_dtype(self.df[col]):
                    detection["target_column"] = col
                    break
        
        # Detect categorical columns
        for col in self.df.columns:
            if col != detection["date_column"] and col != detection["target_column"]:
                if self.df[col].dtype == 'object' or self.df[col].nunique() < 50:
                    detection["categorical_columns"].append(col)
                elif pd.api.types.is_numeric_dtype(self.df[col]):
                    detection["numeric_columns"].append(col)
        
        self.date_column = detection["date_column"]
        self.target_column = detection["target_column"]
        self.categorical_columns = detection["categorical_columns"]
        
        return detection
    
    def get_data_overview(self) -> Dict:
        """Return data overview and statistics."""
        if self.df is None:
            return {"error": "No data loaded"}
        
        # Convert dtypes to strings for JSON serialization
        dtypes_dict = {col: str(dtype) for col, dtype in self.df.dtypes.items()}
        
        # Convert summary stats to proper format
        summary_stats = {}
        for col in self.df.describe().columns:
            summary_stats[col] = {
                k: float(v) if not pd.isna(v) else None 
                for k, v in self.df.describe()[col].items()
            }
        
        overview = {
            "shape": {"rows": int(self.df.shape[0]), "columns": int(self.df.shape[1])},
            "columns": self.df.columns.tolist(),
            "dtypes": dtypes_dict,
            "missing_values": {col: int(count) for col, count in self.df.isnull().sum().items()},
            "duplicates": int(self.df.duplicated().sum()),
            "summary_stats": summary_stats
        }
        
        return overview
    
    def preprocess(self, date_col: str, target_col: str) -> Dict:
        """Preprocess data: handle missing values, convert dates, remove duplicates."""
        try:
            # Remove duplicates
            self.df = self.df.drop_duplicates()
            
            # Convert date column
            self.df[date_col] = pd.to_datetime(self.df[date_col])
            
            # Sort by date
            self.df = self.df.sort_values(by=date_col)
            
            # Handle missing values in target column (interpolate)
            if self.df[target_col].isnull().sum() > 0:
                self.df[target_col] = self.df[target_col].interpolate(method='linear')
            
            # Forward fill for categorical columns (updated syntax)
            for col in self.categorical_columns:
                if col in self.df.columns:
                    self.df[col] = self.df[col].ffill().bfill()
            
            # Fill remaining nulls with 0 for numeric columns
            numeric_cols = self.df.select_dtypes(include=[np.number]).columns
            for col in numeric_cols:
                if col != target_col:
                    self.df[col] = self.df[col].fillna(0)
            
            return {
                "success": True,
                "rows_after_cleaning": int(len(self.df)),
                "missing_values": int(self.df.isnull().sum().sum())
            }
        except Exception as e:
            return {"error": f"Preprocessing failed: {str(e)}"}
    
    def encode_categorical(self, categorical_cols: List[str]) -> Dict:
        """Encode categorical variables using LabelEncoder."""
        try:
            from sklearn.preprocessing import LabelEncoder
            
            self.encoder_dict = {}
            for col in categorical_cols:
                if col in self.df.columns:
                    le = LabelEncoder()
                    self.df[col] = le.fit_transform(self.df[col].astype(str))
                    self.encoder_dict[col] = le
            
            return {"success": True, "encoded_columns": categorical_cols}
        except Exception as e:
            return {"error": f"Encoding failed: {str(e)}"}
    
    def get_processed_data(self) -> pd.DataFrame:
        """Return processed dataframe."""
        return self.df.copy()
