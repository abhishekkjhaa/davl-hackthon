"""
Configuration management for the application.
Can extend with environment variable management.
"""

import os
from datetime import timedelta

# API Configuration
API_VERSION = "1.0.0"
API_TITLE = "Retail Sales Forecasting API"
API_DESCRIPTION = "End-to-end ML pipeline for retail sales forecasting"

# Server Configuration
SERVER_HOST = os.getenv("SERVER_HOST", "0.0.0.0")
SERVER_PORT = int(os.getenv("SERVER_PORT", 8000))
DEBUG = os.getenv("DEBUG", "True").lower() == "true"

# Model Configuration
TRAIN_TEST_SPLIT = 0.2
FORECAST_MAX_DAYS = 365
FORECAST_MIN_DAYS = 1

# Feature Configuration
LAG_FEATURES = [1, 7, 14, 30]
ROLLING_WINDOWS = [7, 14, 30]

# XGBoost Configuration
XGBOOST_PARAMS = {
    "n_estimators": 100,
    "max_depth": 6,
    "learning_rate": 0.1,
    "subsample": 0.8,
    "colsample_bytree": 0.8,
    "random_state": 42
}

# Data Validation
MIN_DATASET_SIZE = 30
MAX_FILE_SIZE = 50 * 1024 * 1024  # 50 MB

# CORS Configuration
CORS_ORIGINS = ["*"]  # Change to specific origins in production
CORS_CREDENTIALS = True
CORS_METHODS = ["*"]
CORS_HEADERS = ["*"]
