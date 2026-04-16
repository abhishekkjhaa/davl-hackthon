#!/usr/bin/env python3
"""
Development and Testing Script
Demonstrates API usage and data flow
"""

import requests
import json
from pathlib import Path
import time

BASE_URL = "http://localhost:8000"
API_BASE = f"{BASE_URL}/api"

# Colors for terminal output
class Colors:
    HEADER = '\033[95m'
    OKBLUE = '\033[94m'
    OKCYAN = '\033[96m'
    OKGREEN = '\033[92m'
    WARNING = '\033[93m'
    FAIL = '\033[91m'
    ENDC = '\033[0m'
    BOLD = '\033[1m'
    UNDERLINE = '\033[4m'


def print_header(text):
    print(f"\n{Colors.HEADER}{Colors.BOLD}{'='*60}{Colors.ENDC}")
    print(f"{Colors.HEADER}{Colors.BOLD}{text}{Colors.ENDC}")
    print(f"{Colors.HEADER}{Colors.BOLD}{'='*60}{Colors.ENDC}\n")


def print_success(text):
    print(f"{Colors.OKGREEN}✓ {text}{Colors.ENDC}")


def print_info(text):
    print(f"{Colors.OKCYAN}ℹ {text}{Colors.ENDC}")


def print_error(text):
    print(f"{Colors.FAIL}✗ {text}{Colors.ENDC}")


def print_response(response):
    print(json.dumps(response, indent=2, default=str))


def test_health():
    """Test API health check."""
    print_header("Testing API Health")
    try:
        response = requests.get(f"{BASE_URL}/health")
        if response.status_code == 200:
            print_success("API is healthy")
            print_response(response.json())
            return True
        else:
            print_error("API health check failed")
            return False
    except requests.exceptions.ConnectionError:
        print_error("Cannot connect to API. Is backend running?")
        return False


def test_upload():
    """Test dataset upload."""
    print_header("Testing Dataset Upload")
    
    sample_path = Path("data/sample_sales_data.csv")
    if not sample_path.exists():
        print_error(f"Sample data not found at {sample_path}")
        return None
    
    try:
        with open(sample_path, 'rb') as f:
            files = {'file': ('sample_sales_data.csv', f, 'text/csv')}
            response = requests.post(f"{API_BASE}/upload", files=files)
        
        if response.status_code == 200:
            print_success("File uploaded successfully")
            data = response.json()['data']
            print_info(f"Rows: {data['rows']}, Columns: {data['columns']}")
            print_response(data)
            return data
        else:
            print_error(f"Upload failed: {response.text}")
            return None
    except Exception as e:
        print_error(f"Upload error: {str(e)}")
        return None


def test_data_overview(upload_data):
    """Test data overview."""
    print_header("Testing Data Overview")
    
    try:
        response = requests.get(f"{API_BASE}/data-overview")
        if response.status_code == 200:
            print_success("Data overview retrieved")
            overview = response.json()['data']
            print_info(f"Shape: {overview['shape']}")
            print_info(f"Missing values: {sum(overview['missing_values'].values())}")
            print_info(f"Duplicates: {overview['duplicates']}")
            return overview
        else:
            print_error(f"Overview failed: {response.text}")
            return None
    except Exception as e:
        print_error(f"Error: {str(e)}")
        return None


def test_preprocessing(upload_data):
    """Test data preprocessing."""
    print_header("Testing Data Preprocessing")
    
    schema = upload_data['schema']
    payload = {
        "date_column": schema['date_column'],
        "target_column": schema['target_column'],
        "categorical_columns": schema['categorical_columns']
    }
    
    try:
        response = requests.post(f"{API_BASE}/preprocess", json=payload)
        if response.status_code == 200:
            print_success("Data preprocessing completed")
            print_response(response.json()['data'])
            return True
        else:
            print_error(f"Preprocessing failed: {response.text}")
            return False
    except Exception as e:
        print_error(f"Error: {str(e)}")
        return False


def test_training(upload_data):
    """Test model training."""
    print_header("Testing Model Training")
    
    schema = upload_data['schema']
    payload = {
        "feature_columns": [
            "year", "month", "day", "dayofweek", "quarter",
            "lag_1", "lag_7", "lag_14", "lag_30",
            "rolling_mean_7", "rolling_mean_14", "rolling_mean_30",
            "rolling_std_7", "rolling_std_14", "rolling_std_30",
            "rolling_min_7", "rolling_min_14", "rolling_min_30",
            "rolling_max_7", "rolling_max_14", "rolling_max_30",
            "rolling_median_7", "rolling_median_30",
            "trend"
        ],
        "target_column": schema['target_column'],
        "date_column": schema['date_column'],
        "test_size": 0.2
    }
    
    try:
        response = requests.post(f"{API_BASE}/train", json=payload, timeout=60)
        if response.status_code == 200:
            print_success("Model training completed")
            print_response(response.json()['data'])
            return True
        else:
            print_error(f"Training failed: {response.text}")
            return False
    except Exception as e:
        print_error(f"Error: {str(e)}")
        return False


def test_metrics():
    """Test model metrics retrieval."""
    print_header("Testing Model Metrics")
    
    try:
        response = requests.get(f"{API_BASE}/metrics")
        if response.status_code == 200:
            print_success("Metrics retrieved")
            print_response(response.json()['data'])
            return True
        else:
            print_error(f"Metrics retrieval failed: {response.text}")
            return False
    except Exception as e:
        print_error(f"Error: {str(e)}")
        return False


def test_forecast():
    """Test sales forecasting."""
    print_header("Testing Sales Forecast")
    
    payload = {"days_ahead": 30}
    
    try:
        response = requests.post(f"{API_BASE}/forecast", json=payload)
        if response.status_code == 200:
            print_success("Forecast generated")
            data = response.json()['data']
            print_info(f"Forecast dates: {len(data['forecast_dates'])}")
            print_info(f"Date range: {data['forecast_dates'][0]} to {data['forecast_dates'][-1]}")
            
            values = data['forecast_values']
            print_info(f"Average predicted sales: {sum(values)/len(values):.2f}")
            print_info(f"Min: {min(values):.2f}, Max: {max(values):.2f}")
            return True
        else:
            print_error(f"Forecast failed: {response.text}")
            return False
    except Exception as e:
        print_error(f"Error: {str(e)}")
        return False


def test_insights():
    """Test insights generation."""
    print_header("Testing Insights Generation")
    
    try:
        response = requests.get(f"{API_BASE}/insights")
        if response.status_code == 200:
            print_success("Insights generated")
            insights = response.json()['data']
            
            print_info(f"Trend: {insights['trend']['trend'].upper()}")
            print_info(f"Volatility: {insights['volatility']['volatility'].upper()}")
            
            if 'weekly' in insights['seasonality']:
                peak = insights['seasonality']['weekly']['peak_day']
                print_info(f"Peak day: {peak}")
            
            return True
        else:
            print_error(f"Insights failed: {response.text}")
            return False
    except Exception as e:
        print_error(f"Error: {str(e)}")
        return False


def test_recommendations():
    """Test recommendations generation."""
    print_header("Testing Recommendations")
    
    try:
        response = requests.get(f"{API_BASE}/recommendations")
        if response.status_code == 200:
            print_success("Recommendations generated")
            recommendations = response.json()['data']['recommendations']
            print_info(f"Generated {len(recommendations)} recommendations:")
            for i, rec in enumerate(recommendations[:5], 1):
                print(f"  {i}. {rec}")
            return True
        else:
            print_error(f"Recommendations failed: {response.text}")
            return False
    except Exception as e:
        print_error(f"Error: {str(e)}")
        return False


def run_full_pipeline():
    """Run the complete test pipeline."""
    print_header("RETAIL SALES FORECASTING - FULL PIPELINE TEST")
    
    # Check health
    if not test_health():
        print_error("Cannot proceed without healthy API")
        return
    
    # Upload data
    upload_data = test_upload()
    if not upload_data:
        print_error("Cannot proceed without data")
        return
    
    time.sleep(1)
    
    # Get overview
    test_data_overview(upload_data)
    
    time.sleep(1)
    
    # Preprocess
    if not test_preprocessing(upload_data):
        print_error("Preprocessing failed, aborting pipeline")
        return
    
    time.sleep(1)
    
    # Train
    if not test_training(upload_data):
        print_error("Training failed, aborting pipeline")
        return
    
    time.sleep(1)
    
    # Get metrics
    test_metrics()
    
    time.sleep(1)
    
    # Forecast
    test_forecast()
    
    time.sleep(1)
    
    # Insights
    test_insights()
    
    time.sleep(1)
    
    # Recommendations
    test_recommendations()
    
    print_header("PIPELINE COMPLETE")
    print_success("All tests completed successfully!")


if __name__ == "__main__":
    run_full_pipeline()
