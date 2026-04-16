"""Feature engineering module for time series forecasting."""

import pandas as pd
import numpy as np
from typing import Tuple, Dict, List


class FeatureEngineer:
    """Generate features for time series forecasting."""
    
    def __init__(self, df: pd.DataFrame, date_col: str, target_col: str):
        self.df = df.copy()
        self.date_col = date_col
        self.target_col = target_col
        self.feature_columns = []
    
    def add_date_features(self) -> pd.DataFrame:
        """Extract date features: year, month, day, dayofweek, quarter."""
        self.df['year'] = self.df[self.date_col].dt.year
        self.df['month'] = self.df[self.date_col].dt.month
        self.df['day'] = self.df[self.date_col].dt.day
        self.df['dayofweek'] = self.df[self.date_col].dt.dayofweek
        self.df['quarter'] = self.df[self.date_col].dt.quarter
        self.df['dayofyear'] = self.df[self.date_col].dt.dayofyear
        self.df['weekofyear'] = self.df[self.date_col].dt.isocalendar().week
        
        self.feature_columns.extend(['year', 'month', 'day', 'dayofweek', 'quarter', 'dayofyear', 'weekofyear'])
        return self.df
    
    def add_lag_features(self, lags: List[int] = [1, 7, 14, 30]) -> pd.DataFrame:
        """Add lag features for target variable."""
        for lag in lags:
            self.df[f'lag_{lag}'] = self.df[self.target_col].shift(lag)
            self.feature_columns.append(f'lag_{lag}')
        
        return self.df
    
    def add_rolling_features(self, windows: List[int] = [7, 14, 30]) -> pd.DataFrame:
        """Add rolling mean and std features."""
        for window in windows:
            self.df[f'rolling_mean_{window}'] = self.df[self.target_col].rolling(window=window).mean()
            self.df[f'rolling_std_{window}'] = self.df[self.target_col].rolling(window=window).std()
            self.df[f'rolling_min_{window}'] = self.df[self.target_col].rolling(window=window).min()
            self.df[f'rolling_max_{window}'] = self.df[self.target_col].rolling(window=window).max()
            
            self.feature_columns.extend([
                f'rolling_mean_{window}',
                f'rolling_std_{window}',
                f'rolling_min_{window}',
                f'rolling_max_{window}'
            ])
        
        return self.df
    
    def add_trend_feature(self) -> pd.DataFrame:
        """Add trend feature (days since start)."""
        self.df['trend'] = np.arange(len(self.df))
        self.feature_columns.append('trend')
        return self.df
    
    def add_moving_median(self, windows: List[int] = [7, 30]) -> pd.DataFrame:
        """Add moving median features."""
        for window in windows:
            self.df[f'rolling_median_{window}'] = self.df[self.target_col].rolling(window=window).median()
            self.feature_columns.append(f'rolling_median_{window}')
        
        return self.df
    
    def remove_nan_rows(self) -> pd.DataFrame:
        """Remove rows with NaN values (created by lag/rolling features)."""
        initial_len = len(self.df)
        self.df = self.df.dropna()
        removed = initial_len - len(self.df)
        print(f"Removed {removed} rows with NaN values")
        return self.df
    
    def get_engineered_data(self) -> Tuple[pd.DataFrame, List[str]]:
        """Return engineered dataframe and feature column names."""
        return self.df, self.feature_columns
    
    def engineer_full(self) -> Tuple[pd.DataFrame, List[str]]:
        """Run all feature engineering steps."""
        self.add_date_features()
        self.add_lag_features(lags=[1, 7, 14, 30])
        self.add_rolling_features(windows=[7, 14, 30])
        self.add_moving_median(windows=[7, 30])
        self.add_trend_feature()
        self.remove_nan_rows()
        
        return self.get_engineered_data()
