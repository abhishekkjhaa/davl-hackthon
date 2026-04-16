"""Machine learning model training and prediction."""

import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, mean_squared_error, mean_absolute_percentage_error
import xgboost as xgb
from typing import Dict, Tuple, List
import joblib
from pathlib import Path


class SalesForecaster:
    """Train and forecast sales using multiple models."""
    
    def __init__(self):
        self.xgboost_model = None
        self.linear_model = None
        self.scaler = StandardScaler()
        self.metrics = {}
        self.feature_columns = []
        self.target_col = None
        self.date_col = None
        self.df = None
    
    def prepare_data(self, df: pd.DataFrame, feature_cols: List[str], target_col: str, 
                     date_col: str, test_size: float = 0.2) -> Dict:
        """Prepare data for training."""
        try:
            self.df = df.copy()
            self.feature_columns = feature_cols
            self.target_col = target_col
            self.date_col = date_col
            
            X = self.df[feature_cols].values
            y = self.df[target_col].values
            
            # Scale features
            X_scaled = self.scaler.fit_transform(X)
            
            # Train-test split
            X_train, X_test, y_train, y_test, idx_train, idx_test = train_test_split(
                X_scaled, y, np.arange(len(X_scaled)), 
                test_size=test_size, shuffle=False
            )
            
            self.X_train = X_train
            self.X_test = X_test
            self.y_train = y_train
            self.y_test = y_test
            self.idx_test = idx_test
            
            return {
                "success": True,
                "train_size": len(X_train),
                "test_size": len(X_test)
            }
        except Exception as e:
            return {"error": f"Data preparation failed: {str(e)}"}
    
    def train_xgboost(self) -> Dict:
        """Train XGBoost model."""
        try:
            self.xgboost_model = xgb.XGBRegressor(
                n_estimators=100,
                max_depth=6,
                learning_rate=0.1,
                subsample=0.8,
                colsample_bytree=0.8,
                random_state=42
            )
            
            self.xgboost_model.fit(self.X_train, self.y_train)
            
            # Evaluate
            y_pred = self.xgboost_model.predict(self.X_test)
            
            mae = float(mean_absolute_error(self.y_test, y_pred))
            rmse = float(np.sqrt(mean_squared_error(self.y_test, y_pred)))
            mape = float(mean_absolute_percentage_error(self.y_test, y_pred))
            
            self.metrics['xgboost'] = {
                'mae': mae,
                'rmse': rmse,
                'mape': mape
            }
            
            return {
                "model": "XGBoost",
                "mae": mae,
                "rmse": rmse,
                "mape": mape
            }
        except Exception as e:
            return {"error": f"XGBoost training failed: {str(e)}"}
    
    def train_linear_regression(self) -> Dict:
        """Train Linear Regression baseline model."""
        try:
            self.linear_model = LinearRegression()
            self.linear_model.fit(self.X_train, self.y_train)
            
            # Evaluate
            y_pred = self.linear_model.predict(self.X_test)
            
            mae = float(mean_absolute_error(self.y_test, y_pred))
            rmse = float(np.sqrt(mean_squared_error(self.y_test, y_pred)))
            mape = float(mean_absolute_percentage_error(self.y_test, y_pred))
            
            self.metrics['linear_regression'] = {
                'mae': mae,
                'rmse': rmse,
                'mape': mape
            }
            
            return {
                "model": "Linear Regression",
                "mae": mae,
                "rmse": rmse,
                "mape": mape
            }
        except Exception as e:
            return {"error": f"Linear Regression training failed: {str(e)}"}
    
    def forecast(self, days_ahead: int = 30) -> Dict:
        """Forecast future sales using best model (XGBoost)."""
        if self.xgboost_model is None:
            return {"error": "Model not trained yet"}
        
        try:
            # Use last row of data as starting point
            last_data = self.df.iloc[-1].copy()
            last_date = pd.to_datetime(self.df[self.date_col].iloc[-1])
            
            forecasts = []
            forecast_dates = []
            
            # Get last values for lag features
            last_values = self.df[self.target_col].tail(30).values
            
            for i in range(days_ahead):
                # Create future date
                future_date = last_date + pd.Timedelta(days=i+1)
                forecast_dates.append(future_date)
                
                # Build feature vector for forecast
                future_features = np.zeros(len(self.feature_columns))
                
                # Fill in date features
                for j, col in enumerate(self.feature_columns):
                    if col == 'year':
                        future_features[j] = future_date.year
                    elif col == 'month':
                        future_features[j] = future_date.month
                    elif col == 'day':
                        future_features[j] = future_date.day
                    elif col == 'dayofweek':
                        future_features[j] = future_date.dayofweek
                    elif col == 'quarter':
                        future_features[j] = future_date.quarter
                    elif col == 'dayofyear':
                        future_features[j] = future_date.dayofyear
                    elif col == 'weekofyear':
                        future_features[j] = future_date.isocalendar()[1]
                    elif col == 'trend':
                        future_features[j] = len(self.df) + i + 1
                    elif col.startswith('lag_'):
                        lag = int(col.split('_')[1])
                        if lag <= len(last_values):
                            future_features[j] = last_values[-lag]
                    elif col.startswith('rolling_'):
                        # Use mean of last values
                        future_features[j] = np.mean(last_values)
                
                # Scale features
                future_features_scaled = self.scaler.transform([future_features])
                
                # Predict
                pred = self.xgboost_model.predict(future_features_scaled)[0]
                forecasts.append(max(0, float(pred)))  # Ensure positive
                
                # Update last values
                last_values = np.append(last_values[1:], pred)
            
            return {
                "success": True,
                "forecast_dates": [str(d.date()) for d in forecast_dates],
                "forecast_values": forecasts
            }
        except Exception as e:
            return {"error": f"Forecasting failed: {str(e)}"}
    
    def get_metrics(self) -> Dict:
        """Return all model metrics."""
        return self.metrics
    
    def save_model(self, filepath: str) -> Dict:
        """Save trained model to disk."""
        try:
            model_data = {
                'xgboost': self.xgboost_model,
                'linear': self.linear_model,
                'scaler': self.scaler,
                'feature_columns': self.feature_columns,
                'metrics': self.metrics
            }
            joblib.dump(model_data, filepath)
            return {"success": True, "message": f"Model saved to {filepath}"}
        except Exception as e:
            return {"error": f"Failed to save model: {str(e)}"}
    
    def load_model(self, filepath: str) -> Dict:
        """Load trained model from disk."""
        try:
            model_data = joblib.load(filepath)
            self.xgboost_model = model_data['xgboost']
            self.linear_model = model_data['linear']
            self.scaler = model_data['scaler']
            self.feature_columns = model_data['feature_columns']
            self.metrics = model_data['metrics']
            return {"success": True, "message": f"Model loaded from {filepath}"}
        except Exception as e:
            return {"error": f"Failed to load model: {str(e)}"}
