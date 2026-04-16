# API Response Examples

## 1. Upload Dataset Response

### Request
```bash
POST /api/upload
Content-Type: multipart/form-data

file: sample_sales_data.csv
```

### Response (200 OK)
```json
{
  "success": true,
  "data": {
    "file": "sample_sales_data.csv",
    "rows": 100,
    "columns": 5,
    "schema": {
      "date_column": "date",
      "target_column": "sales",
      "categorical_columns": ["store", "product"],
      "numeric_columns": ["promotion"]
    }
  }
}
```

---

## 2. Data Overview Response

### Request
```bash
GET /api/data-overview
```

### Response (200 OK)
```json
{
  "success": true,
  "data": {
    "shape": {
      "rows": 100,
      "columns": 5
    },
    "columns": ["date", "sales", "store", "product", "promotion"],
    "dtypes": {
      "date": "object",
      "sales": "int64",
      "store": "object",
      "product": "object",
      "promotion": "int64"
    },
    "missing_values": {
      "date": 0,
      "sales": 2,
      "store": 0,
      "product": 1,
      "promotion": 0
    },
    "duplicates": 0,
    "summary_stats": {
      "sales": {
        "count": 98.0,
        "mean": 3500.23,
        "std": 1200.45,
        "min": 1200.0,
        "25%": 2600.0,
        "50%": 3400.0,
        "75%": 4200.0,
        "max": 6500.0
      }
    }
  }
}
```

---

## 3. Preprocessing Response

### Request
```bash
POST /api/preprocess
Content-Type: application/json

{
  "date_column": "date",
  "target_column": "sales",
  "categorical_columns": ["store", "product"]
}
```

### Response (200 OK)
```json
{
  "success": true,
  "data": {
    "preprocessing": {
      "success": true,
      "rows_after_cleaning": 99,
      "missing_values": 0
    },
    "encoding": {
      "success": true,
      "encoded_columns": ["store", "product"]
    }
  }
}
```

---

## 4. Training Response

### Request
```bash
POST /api/train
Content-Type: application/json

{
  "feature_columns": [
    "year", "month", "day", "dayofweek", "quarter",
    "lag_1", "lag_7", "lag_14", "lag_30",
    "rolling_mean_7", "rolling_mean_14", "rolling_mean_30",
    "rolling_std_7", "rolling_std_14", "rolling_std_30",
    "trend"
  ],
  "target_column": "sales",
  "date_column": "date",
  "test_size": 0.2
}
```

### Response (200 OK)
```json
{
  "success": true,
  "data": {
    "xgboost": {
      "model": "XGBoost",
      "mae": 245.67,
      "rmse": 312.45,
      "mape": 8.92
    },
    "linear_regression": {
      "model": "Linear Regression",
      "mae": 398.23,
      "rmse": 456.78,
      "mape": 12.34
    },
    "message": "Models trained successfully"
  }
}
```

---

## 5. Forecast Response

### Request
```bash
POST /api/forecast
Content-Type: application/json

{
  "days_ahead": 30
}
```

### Response (200 OK)
```json
{
  "success": true,
  "data": {
    "success": true,
    "forecast_dates": [
      "2023-04-01",
      "2023-04-02",
      "2023-04-03",
      "..."
    ],
    "forecast_values": [
      5234.56,
      5412.34,
      5678.92,
      "..."
    ]
  }
}
```

---

## 6. Insights Response

### Request
```bash
GET /api/insights
```

### Response (200 OK)
```json
{
  "success": true,
  "data": {
    "trend": {
      "trend": "uptrend",
      "change_pct": 15.3,
      "message": "Sales are increasing! Average uplift of 15.3%"
    },
    "seasonality": {
      "weekly": {
        "peak_day": "Saturday",
        "low_day": "Monday",
        "peak_avg": 5234.5,
        "low_avg": 2800.3
      },
      "monthly": {
        "peak_month": "Dec",
        "low_month": "Jan"
      }
    },
    "volatility": {
      "volatility": "moderate",
      "coefficient_of_variation": 28.5,
      "message": "Sales show moderate variability (CV: 28.5%)"
    },
    "peak_periods": {
      "peak_threshold": 4500.0,
      "peak_days_pct": 25.0,
      "num_peak_days": 25
    },
    "raw_insights": [
      {
        "type": "trend",
        "message": "Sales are increasing! Average uplift of 15.3%"
      },
      {
        "type": "seasonality",
        "message": "Weekly Pattern: Peak sales on Saturday (avg: 5234), Lowest on Monday (avg: 2800)"
      }
    ],
    "recommendations": [
      "✓ Sales momentum is positive - maintain current strategy",
      "📦 Increase inventory and staffing on Saturdays",
      "🎯 Run targeted promotions on Mondays to boost sales",
      "📈 Prepare for high demand in December with extra resources"
    ]
  }
}
```

---

## 7. Recommendations Response

### Request
```bash
GET /api/recommendations
```

### Response (200 OK)
```json
{
  "success": true,
  "data": {
    "recommendations": [
      "✓ Sales momentum is positive - maintain current strategy and capitalize on growth",
      "📦 Increase inventory and staffing on Saturdays",
      "🎯 Run targeted promotions on Mondays to boost sales",
      "📈 Prepare for high demand in December with extra resources",
      "💰 Consider discount campaigns in January to stimulate demand",
      "⚡ High sales volatility detected - improve demand forecasting and safety stock levels",
      "🎁 Focus marketing efforts on peak periods (25% of days)",
      "📊 Monitor top-performing categories/products and allocate more budget",
      "🔍 Analyze customer behavior during peak periods to understand buying patterns"
    ],
    "count": 9
  }
}
```

---

## Error Response Examples

### Invalid File Format
```json
{
  "success": false,
  "error": "Unsupported file format. Use CSV or Excel."
}
```

### Missing Required Fields
```json
{
  "success": false,
  "error": "Missing required fields: date_column, target_column"
}
```

### Model Not Trained
```json
{
  "success": false,
  "error": "Model not trained yet"
}
```

---

## Testing with cURL

### Upload File
```bash
curl -X POST "http://localhost:8000/api/upload" \
  -F "file=@data/sample_sales_data.csv"
```

### Get Data Overview
```bash
curl "http://localhost:8000/api/data-overview"
```

### Preprocess Data
```bash
curl -X POST "http://localhost:8000/api/preprocess" \
  -H "Content-Type: application/json" \
  -d '{
    "date_column": "date",
    "target_column": "sales",
    "categorical_columns": ["store", "product"]
  }'
```

### Train Models
```bash
curl -X POST "http://localhost:8000/api/train" \
  -H "Content-Type: application/json" \
  -d '{
    "feature_columns": ["year", "month", "day", "lag_1", "lag_7"],
    "target_column": "sales",
    "date_column": "date",
    "test_size": 0.2
  }'
```

### Generate Forecast
```bash
curl -X POST "http://localhost:8000/api/forecast" \
  -H "Content-Type: application/json" \
  -d '{"days_ahead": 30}'
```

### Get Insights
```bash
curl "http://localhost:8000/api/insights"
```

### Get Recommendations
```bash
curl "http://localhost:8000/api/recommendations"
```
