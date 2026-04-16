# Features Documentation

## 📊 Core Features

### 1. Dataset Upload & Auto-Detection
- **Format Support:** CSV, Excel (.xlsx, .xls)
- **Schema Detection:**
  - Automatically identifies date columns
  - Detects target variable (sales, revenue, amount)
  - Recognizes categorical columns (store, product, category)
  - Identifies numeric features (price, quantity, promotion)
- **Data Validation:**
  - File size limits (50 MB default)
  - Format validation
  - Column type detection

### 2. Smart Data Preprocessing
- **Missing Value Handling:**
  - Interpolation for numerical columns
  - Forward/backward fill for categorical
  - Automatic detection of missing patterns
- **Data Cleaning:**
  - Duplicate row removal
  - Outlier detection (optional)
  - Invalid format handling
- **Time Series Sorting:**
  - Automatic date-based sorting
  - Handles irregular time intervals
- **Categorical Encoding:**
  - Label encoding for ML compatibility
  - Preserves original values for display

### 3. Advanced Feature Engineering
#### Date Features
```
- Year: 2023
- Month: 1-12
- Day: 1-31
- Day of Week: 0-6 (Monday=0, Sunday=6)
- Quarter: 1-4
- Day of Year: 1-365
- Week of Year: 1-52
```

#### Lag Features
```
- lag_1: Previous day's sales
- lag_7: Sales from 7 days ago
- lag_14: Sales from 2 weeks ago
- lag_30: Sales from 30 days ago
```

#### Rolling Statistics
```
7-day windows:
- rolling_mean_7
- rolling_std_7
- rolling_min_7
- rolling_max_7
- rolling_median_7

14-day and 30-day windows with same statistics
```

#### Trend Features
```
- Linear trend indicator (0, 1, 2, 3, ...)
- Captures long-term direction
```

### 4. Machine Learning Models

#### XGBoost Regressor (Primary)
- **Configuration:**
  - 100 decision trees
  - Max depth: 6
  - Learning rate: 0.1
  - Subsample: 80%
  - Column sample: 80%
- **Strengths:**
  - Handles non-linear relationships
  - Captures feature interactions
  - Robust to outliers
  - Best performance on test set

#### Linear Regression (Baseline)
- **Configuration:**
  - Standard scikit-learn implementation
  - No regularization (can add L1/L2)
- **Purpose:**
  - Quick baseline comparison
  - Identifies linear relationships
  - Lower complexity alternative

#### Model Training
- **Train/Test Split:** 80/20 (default, configurable)
- **Scaling:** StandardScaler for feature normalization
- **Cross-validation:** Optional (can be added)

### 5. Evaluation Metrics

#### MAE (Mean Absolute Error)
- Measures average prediction error
- Unit: Same as target variable
- Interpretation: Lower is better
- Formula: Σ|predicted - actual| / n

#### RMSE (Root Mean Squared Error)
- Penalizes larger errors more
- Unit: Same as target variable
- Interpretation: Lower is better
- More sensitive to outliers than MAE

#### MAPE (Mean Absolute Percentage Error)
- Percentage-based error metric
- Unit: Percentage (%)
- Interpretation: Lower is better
- Scale-independent comparison

### 6. Sales Forecasting
- **Forecast Horizon:** 1-365 days ahead
- **Methodology:**
  1. Generate future date features
  2. Use existing lag/rolling values
  3. Predict with trained model
  4. Update lag values iteratively
  5. Ensure positive predictions
- **Features Used:**
  - All trained model features
  - Dynamic lag features
  - Dynamic rolling statistics

### 7. Auto-Insights Engine

#### Trend Analysis
```
Uptrend: > 10% increase
  Message: "Sales are increasing! Average uplift of X%"
  
Downtrend: < -10% decrease
  Message: "Sales are declining. Average decrease of X%"
  
Stable: Between -10% and 10%
  Message: "Sales are stable with minimal change"
```

#### Seasonality Detection
**Weekly Patterns:**
- Identifies peak and low days of week
- Calculates average sales by day
- Provides insights for staffing/inventory

**Monthly Patterns:**
- Identifies peak and low months
- Useful for annual planning
- Guides promotional calendar

#### Volatility Analysis
```
Coefficient of Variation (CV):
  Stable: CV < 20%
  Moderate: 20% < CV < 40%
  High: CV > 40%
  
Indicates predictability:
- Low volatility = more predictable
- High volatility = less predictable
```

#### Peak Period Identification
- Identifies top 25% of sales days
- Calculates threshold values
- Shows percentage of peak days
- Critical for marketing focus

### 8. Business Recommendations
System generates recommendations in categories:
- **Inventory Management:** When to stock up
- **Promotions:** When to run campaigns
- **Staffing:** When to increase resources
- **Marketing:** Where to focus budget
- **Pricing:** Optimization opportunities
- **Forecasting:** Accuracy improvements

---

## 🎨 UI Features

### Dashboard Components

#### 1. File Upload
- Drag-and-drop interface
- File browser option
- Format validation display
- Requirements checklist

#### 2. Data Overview
- Statistics cards (rows, columns, missing values)
- Column information table
- Data quality metrics
- Missing value indicators

#### 3. Schema Configuration
- Date column selector
- Target column picker
- Categorical column multi-select
- Preprocessing action list

#### 4. Training Dashboard
- Test size configuration
- Feature engineering info
- Model selection display
- Real-time metric display

#### 5. Forecast Panel
- Days ahead input (1-365)
- Forecast chart placeholder
- Detailed forecast table
- Statistical summary

#### 6. Insights Panel
- Trend card with metrics
- Seasonality insights
- Volatility assessment
- Peak period highlights
- Raw insights list

#### 7. Recommendations Panel
- Actionable suggestions
- Business-focused insights
- Best practices
- Strategic guidance

---

## 🔄 Data Flow Pipeline

```
1. Upload CSV/XLSX
   ↓
2. Automatic Schema Detection
   ↓
3. Data Overview & Quality Metrics
   ↓
4. User Confirms Schema
   ↓
5. Data Preprocessing
   - Cleaning
   - Encoding
   - Sorting
   ↓
6. Feature Engineering
   - Date features
   - Lag features
   - Rolling features
   - Trend features
   ↓
7. Model Training
   - Train/Test Split
   - XGBoost Training
   - Linear Regression Training
   - Metrics Calculation
   ↓
8. Results Generation
   - Insights Extraction
   - Forecast Generation
   - Recommendations Creation
   ↓
9. Display Results
   - Charts & Visualizations
   - Insights Display
   - Recommendations List
```

---

## ⚙️ Configuration Options

### Backend Configuration (config.py)
- Server host/port
- Model parameters
- Feature definitions
- Forecast limits
- Data validation rules

### Frontend Configuration (App.jsx)
- API base URL
- Component styling
- Progress steps
- Processing timeouts

### Environment Variables (.env)
- Debug mode
- API settings
- Database URL (for future)
- Logging level

---

## 🔍 Advanced Features (Future)

### Potential Enhancements
1. **SARIMAX Models** - Seasonal ARIMA integration
2. **Prophet Framework** - Facebook's forecasting tool
3. **Ensemble Methods** - Vote multiple models
4. **Hyperparameter Tuning** - Automated optimization
5. **Database Integration** - PostgreSQL/MongoDB
6. **User Authentication** - JWT-based access
7. **Data Export** - Excel/PDF reports
8. **Real-time Updates** - WebSocket integration
9. **Interactive Charts** - Recharts/Plotly
10. **Model Persistence** - Save/load trained models

---

## 📊 Performance Benchmarks

### Expected Model Performance
(On typical retail dataset with 1-2 years of data)

**XGBoost:**
- MAPE: 5-15%
- RMSE: 200-500 (depends on scale)
- Training time: < 5 seconds

**Linear Regression:**
- MAPE: 8-20%
- RMSE: 300-600
- Training time: < 1 second

### Dataset Size Recommendations
- Minimum: 50 rows
- Optimal: 500+ rows (1-2 years daily data)
- Maximum: 100k+ rows (with optimization)

---

## 🎯 Use Cases

### Retail Stores
- Daily sales forecasting
- Inventory optimization
- Staff scheduling
- Promotional planning

### E-commerce
- Product demand forecasting
- Supply chain planning
- Warehouse management
- Marketing budget allocation

### Restaurants
- Customer traffic prediction
- Food stock planning
- Staffing optimization
- Menu planning

### Hotels
- Occupancy forecasting
- Revenue management
- Housekeeping planning
- Promotional timing

---

End of Features Documentation
