# 📊 Retail Sales Forecasting & Analytics Platform

A **production-ready, end-to-end web application** for retail sales forecasting and data analysis using machine learning.

## 🎯 Features

✅ **Data Upload & Analysis**
- Upload CSV or Excel datasets
- Automatic schema detection (date columns, target variables, categorical features)
- Data quality assessment and cleansing

✅ **Intelligent Preprocessing**
- Handle missing values (interpolation)
- Duplicate row removal
- Categorical variable encoding
- Time series sorting

✅ **Advanced Feature Engineering**
- Date features: Year, Month, Day, Weekday, Quarter
- Lag features: 1, 7, 14, 30 day lags
- Rolling statistics: mean, std dev, min, max (7, 14, 30 day windows)
- Trend indicators

✅ **Machine Learning Models**
- **XGBoost Regressor** - Primary forecasting model
- **Linear Regression** - Baseline for comparison
- Train/test splitting
- Model evaluation metrics (MAE, RMSE, MAPE)

✅ **Sales Forecasting**
- Multi-step ahead predictions
- Configurable forecast horizons (1-365 days)
- Integrated with trained models

✅ **Auto-Insights Engine**
- Trend analysis (uptrend/downtrend/stable)
- Seasonality detection (weekly + monthly patterns)
- Peak period identification
- Volatility assessment
- Sales pattern analysis

✅ **Business Recommendations**
- Data-driven actionable suggestions
- Strategic recommendations based on patterns
- Optimization opportunities

✅ **Beautiful UI Dashboard**
- Step-by-step workflow
- Real-time data visualization
- Progress indicators
- Responsive design

---

## 🏗️ System Architecture

```
Frontend (React + Vite)
        ⬇
API Gateway (FastAPI)
        ⬇
Backend Services
├── Data Processing
├── Feature Engineering
├── ML Pipeline (XGBoost + Linear Regression)
└── Insights & Recommendations Engine
        ⬇
ML Models & Analytics
```

---

## 📁 Project Structure

```
Retail-Analytics-App/
│
├── backend/
│   ├── __init__.py
│   ├── main.py                 # FastAPI application
│   ├── routes/
│   │   ├── __init__.py
│   │   ├── data.py            # Data upload & preprocessing endpoints
│   │   ├── model.py           # Training & forecasting endpoints
│   │   └── insights.py        # Insights & recommendations endpoints
│   ├── services/
│   │   ├── __init__.py
│   │   ├── data_processing.py # Data cleaning & schema detection
│   │   ├── feature_engineering.py # Feature creation
│   │   ├── model.py           # XGBoost + Linear Regression
│   │   └── insights.py        # Insight generation engine
│   └── utils/
│       ├── __init__.py
│       └── helpers.py         # Helper functions
│
├── frontend/
│   ├── src/
│   │   ├── main.jsx           # Entry point
│   │   ├── App.jsx            # Main application
│   │   ├── App.css
│   │   ├── index.css
│   │   └── components/
│   │       ├── FileUpload.jsx   # File upload component
│   │       ├── DataOverview.jsx # Data statistics display
│   │       ├── Preprocessing.jsx # Schema configuration
│   │       ├── TrainingDashboard.jsx # Model training
│   │       ├── ForecastPanel.jsx # Forecast generation
│   │       ├── InsightsPanel.jsx # Insights display
│   │       ├── RecommendationsPanel.jsx # Recommendations
│   │       └── [component].css  # Component styles
│   ├── package.json
│   ├── vite.config.js
│   ├── index.html
│   └── .eslintrc.cjs
│
├── data/
│   └── sample_sales_data.csv   # Sample dataset for testing
│
├── notebooks/                   # (Optional) Jupyter notebooks for EDA
│
├── requirements.txt             # Python dependencies
├── README.md                    # This file
└── .gitignore
```

---

## 🚀 Quick Start

### Prerequisites

- Python 3.8+
- Node.js 16+ (for frontend)
- pip (Python package manager)
- npm (Node package manager)

### Backend Setup

1. **Create Python virtual environment:**
   ```bash
   cd Retail-Analytics-App
   python -m venv venv
   
   # Windows
   venv\Scripts\activate
   
   # macOS/Linux
   source venv/bin/activate
   ```

2. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

3. **Start FastAPI server:**
   ```bash
   cd backend
   python main.py
   ```

   Or use uvicorn directly:
   ```bash
   uvicorn main:app --reload --host 0.0.0.0 --port 8000
   ```

   The API will be available at: `http://localhost:8000`
   - **API Documentation:** `http://localhost:8000/docs`
   - **Health Check:** `http://localhost:8000/health`

### Frontend Setup

1. **Install dependencies:**
   ```bash
   cd frontend
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

   The app will open at: `http://localhost:5173`

### Running Everything Together

Open two terminals:

**Terminal 1 (Backend):**
```bash
cd backend
python main.py
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```

Then open `http://localhost:5173` in your browser.

---

## 📊 API Endpoints Reference

### Data Management

**POST `/api/upload`**
- Uploads CSV or Excel file
- Returns detected schema (date column, target, categorical columns)
- Request: `multipart/form-data` with file

**GET `/api/data-overview`**
- Returns data statistics, missing values, column info
- Response: Data shape, summary statistics, data types

**POST `/api/preprocess`**
- Triggers data preprocessing pipeline
- Required fields: `date_column`, `target_column`
- Optional: `categorical_columns`

### Model Training

**POST `/api/train`**
- Trains XGBoost and Linear Regression models
- Required: `feature_columns`, `target_column`, `date_column`
- Optional: `test_size` (default: 0.2)
- Returns: Model metrics (MAE, RMSE, MAPE)

**GET `/api/metrics`**
- Returns evaluation metrics for trained models
- Response: MAE, RMSE, MAPE for each model

**POST `/api/forecast`**
- Generates sales predictions
- Required: `days_ahead` (1-365)
- Returns: Forecast dates and predicted values

### Insights

**GET `/api/insights`**
- Generates comprehensive insights
- Returns: Trend, seasonality, volatility, peak periods

**GET `/api/recommendations`**
- Generates business recommendations
- Returns: List of actionable suggestions

---

## 📝 Example Usage

### 1. Upload Dataset
```bash
curl -X POST "http://localhost:8000/api/upload" \
  -H "accept: application/json" \
  -F "file=@data/sample_sales_data.csv"
```

**Response:**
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
      "categorical_columns": ["store", "product"]
    }
  }
}
```

### 2. Get Data Overview
```bash
curl "http://localhost:8000/api/data-overview"
```

### 3. Preprocess Data
```bash
curl -X POST "http://localhost:8000/api/preprocess" \
  -H "Content-Type: application/json" \
  -d {
    "date_column": "date",
    "target_column": "sales",
    "categorical_columns": ["store", "product"]
  }
```

### 4. Train Model
```bash
curl -X POST "http://localhost:8000/api/train" \
  -H "Content-Type: application/json" \
  -d {
    "feature_columns": ["year", "month", "day", "lag_1", "lag_7"],
    "target_column": "sales",
    "date_column": "date"
  }
```

### 5. Generate Forecast
```bash
curl -X POST "http://localhost:8000/api/forecast" \
  -H "Content-Type: application/json" \
  -d {
    "days_ahead": 30
  }
```

### 6. Get Insights
```bash
curl "http://localhost:8000/api/insights"
```

---

## 📊 Sample Data Format

### Required Columns
- **Date Column:** ISO date format (YYYY-MM-DD)
- **Target Column:** Numeric values (sales, revenue, etc.)

### Optional Columns
- **Categorical:** Store, Product, Region, Category
- **Numeric:** Price, Quantity, Promotion, Discount

### Example CSV
```csv
date,sales,store,product,promotion
2023-01-01,1500,Store_A,Product_X,0
2023-01-02,1800,Store_A,Product_X,1
2023-01-03,2100,Store_A,Product_X,0
```

### Minimum Dataset Requirements
- **Minimum rows:** 50
- **Date range:** At least 2-3 months of data
- **No extreme outliers:** Clean data quality

---

## 🧠 Machine Learning Pipeline Explained

### 1. Data Processing
- Auto-detects schema (date, target, categorical columns)
- Handles missing values through interpolation
- Removes duplicates
- Encodes categorical variables

### 2. Feature Engineering
```python
Date Features: year, month, day, dayofweek, quarter
Lag Features: sales_lag_1, sales_lag_7, sales_lag_14, sales_lag_30
Rolling Features:
  - rolling_mean_7, rolling_mean_14, rolling_mean_30
  - rolling_std_7, rolling_std_14, rolling_std_30
  - rolling_min_7, rolling_max_7, etc.
Trend: Linear trend indicator
```

### 3. Model Training
- **Train/Test Split:** 80/20 by default
- **XGBoost Regressor:**
  - 100 estimators, max_depth=6
  - learning_rate=0.1
  - Optimized for time series
- **Linear Regression:** Baseline comparison

### 4. Evaluation Metrics
- **MAE (Mean Absolute Error):** Average absolute prediction error
- **RMSE (Root Mean Squared Error):** Penalizes larger errors
- **MAPE (Mean Absolute Percentage Error):** Percentage error metric

### 5. Forecasting
- Uses trained XGBoost model
- Generates future date features
- Propagates lag and rolling features
- Scales features before prediction

---

## 💡 Auto-Insights Engine

### Trend Analysis
Detects if sales are:
- ⬆️ **Uptrend:** +10% or more increase
- ⬇️ **Downtrend:** -10% or more decrease
- ➡️ **Stable:** Minimal change

### Seasonality Detection
- **Weekly Patterns:** Peak vs. low days
- **Monthly Patterns:** Best and worst performing months

### Volatility Assessment
- Coefficient of Variation (CV)
- Stable: CV < 20%
- Moderate: 20% < CV < 40%
- High: CV > 40%

### Peak Period Identification
- Identifies top 25% sales days
- Calculates percentage of peak days

---

## 🎯 Business Recommendations

The system automatically generates recommendations such as:
- 📦 Increase inventory during peak periods
- 🎯 Run promotions during low-demand periods
- 📈 Focus on high-performing categories
- 💰 Optimize pricing strategies
- ⚡ Improve demand forecasting accuracy

---

## 🔧 Configuration & Customization

### Model Parameters (backend/services/model.py)
```python
xgboost_params = {
    'n_estimators': 100,    # Number of trees
    'max_depth': 6,         # Tree depth
    'learning_rate': 0.1,   # Learning rate
    'subsample': 0.8,       # Sample fraction
    'colsample_bytree': 0.8 # Feature fraction
}
```

### Forecast Configuration (backend/services/model.py)
```python
# Maximum forecast horizon (days)
MAX_FORECAST_DAYS = 365

# Minimum historical data required
MIN_HISTORICAL_ROWS = 30
```

### Frontend API Base URL
Update in `frontend/src/App.jsx`:
```javascript
const API_BASE_URL = 'http://localhost:8000/api';
```

---

## 📚 Technology Stack

### Backend
- **FastAPI:** Modern async web framework
- **Pandas:** Data manipulation
- **Scikit-learn:** Machine learning utilities
- **XGBoost:** Gradient boosting
- **Joblib:** Model serialization

### Frontend
- **React 18:** UI framework
- **Vite:** Build tool
- **Axios:** HTTP client
- **CSS3:** Styling (no external CSS framework)

### Database
- In-memory storage (can be extended to PostgreSQL)

---

## 🐛 Troubleshooting

### Backend Won't Start
```bash
# Check Python version
python --version  # Should be 3.8+

# Reinstall dependencies
pip install -r requirements.txt --force-reinstall

# Check port availability (8000)
netstat -ano | findstr :8000
```

### Frontend Build Issues
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Clear Vite cache
rm -rf dist node_modules/.vite
```

### CORS Errors
- Ensure backend `main.py` has CORS enabled
- Check frontend API URL matches backend URL

### Model Training Fails
- Ensure dataset has at least 50 rows
- Check for proper date column format
- Verify no extreme outliers in data

---

## 📈 Performance Optimization

### For Large Datasets (>100k rows)
1. Use database backend instead of in-memory storage
2. Implement data sampling for training
3. Enable caching for API responses
4. Use Redis for session management

### Model Optimization
1. Add SARIMAX for seasonal decomposition
2. Implement ensemble methods
3. Add hyperparameter tuning
4. Use parallel processing for feature engineering

---

## 🔐 Security Considerations

### Current Implementation
- CORS enabled for all origins (for development)
- Basic error handling without sensitive data exposure

### Production Recommendations
1. **Authentication:** Add JWT or OAuth2
2. **Authorization:** Role-based access control
3. **CORS:** Restrict to specific origins
4. **Rate Limiting:** Implement request throttling
5. **Input Validation:** Stricter file upload validation
6. **HTTPS:** Use SSL/TLS in production

---

## 📊 Expected Results

### Sample Output
```json
{
  "trend": {
    "trend": "uptrend",
    "change_pct": 15.3,
    "message": "Sales are increasing! Average uplift of 15.3%"
  },
  "seasonality": {
    "weekly": {
      "peak_day": "Saturday",
      "low_day": "Monday",
      "peak_avg": 5200,
      "low_avg": 2800
    },
    "monthly": {
      "peak_month": "Dec",
      "low_month": "Jan"
    }
  },
  "volatility": {
    "volatility": "moderate",
    "coefficient_of_variation": 28.5
  },
  "recommendations": [
    "✓ Sales momentum is positive - maintain current strategy",
    "📦 Increase inventory and staffing on Saturdays",
    "🎯 Run targeted promotions on Mondays",
    "📈 Prepare for high demand in December with extra resources"
  ]
}
```

---

## 🚢 Deployment Guide

### Docker Deployment

**Dockerfile (Backend):**
```dockerfile
FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install -r requirements.txt

COPY . .

CMD ["uvicorn", "backend.main:app", "--host", "0.0.0.0", "--port", "8000"]
```

**Docker Compose:**
```yaml
version: '3.8'

services:
  backend:
    build: .
    ports:
      - "8000:8000"
    environment:
      - PYTHONUNBUFFERED=1

  frontend:
    build: ./frontend
    ports:
      - "5173:5173"
    depends_on:
      - backend
```

### Cloud Deployment

#### AWS
- **Backend:** AWS Elastic Beanstalk or ECS
- **Frontend:** S3 + CloudFront
- **Database:** RDS PostgreSQL

#### Heroku
```bash
git push heroku main
```

#### Google Cloud
- **Cloud Run:** For containerized backend
- **Firebase Hosting:** For frontend

---

## 📞 Support & Contributing

### Issues & Feedback
Report issues or suggest features via GitHub Issues.

### Contributing
1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

---

## 📄 License

MIT License - feel free to use for personal and commercial projects.

---

## 🎓 Learning Resources

- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [React Documentation](https://react.dev/)
- [XGBoost Guide](https://xgboost.readthedocs.io/)
- [Time Series Forecasting](https://otexts.com/fpp2/)
- [Pandas Tutorial](https://pandas.pydata.org/docs/)

---

## 📊 Next Steps

1. **Run the application** following Quick Start guide
2. **Upload sample data** using `data/sample_sales_data.csv`
3. **Explore auto-generated insights**
4. **Configure forecasting horizon**
5. **Review business recommendations**

---

**Built with ❤️ for retail analytics**

Last Updated: December 2024
Version: 1.0.0
