"""Auto-insights and business recommendations engine."""

import pandas as pd
import numpy as np
from typing import Dict, List
from datetime import datetime


class InsightsEngine:
    """Generate insights and recommendations from sales data."""
    
    def __init__(self, df: pd.DataFrame, target_col: str, date_col: str):
        self.df = df.copy()
        self.target_col = target_col
        self.date_col = date_col
        self.insights = []
        self.recommendations = []
    
    def analyze_trend(self) -> Dict:
        """Detect upward, downward, or stable trends."""
        series = self.df[self.target_col]
        
        if len(series) < 10:
            return {"trend": "insufficient_data"}
        
        # Calculate trend using first and second half comparison
        mid = len(series) // 2
        first_half = series.iloc[:mid].mean()
        second_half = series.iloc[mid:].mean()
        
        change_pct = ((second_half - first_half) / first_half * 100) if first_half > 0 else 0
        
        if change_pct > 10:
            trend = "uptrend"
            message = f"Sales are increasing! Average uplift of {change_pct:.1f}%"
        elif change_pct < -10:
            trend = "downtrend"
            message = f"Sales are declining. Average decrease of {abs(change_pct):.1f}%"
        else:
            trend = "stable"
            message = f"Sales are stable with minimal change ({change_pct:.1f}%)"
        
        self.insights.append({"type": "trend", "message": message})
        
        return {
            "trend": trend,
            "change_pct": round(change_pct, 2),
            "message": message
        }
    
    def detect_seasonality(self) -> Dict:
        """Detect weekly and monthly seasonality patterns."""
        insights = {}
        
        # Weekly seasonality
        if self.date_col in self.df.columns:
            self.df['dayofweek'] = pd.to_datetime(self.df[self.date_col]).dt.dayofweek
            weekly_avg = self.df.groupby('dayofweek')[self.target_col].mean()
            
            peak_day = weekly_avg.idxmax()
            low_day = weekly_avg.idxmin()
            peak_value = weekly_avg.max()
            low_value = weekly_avg.min()
            
            days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
            
            msg = f"Weekly Pattern: Peak sales on {days[peak_day]} (avg: {peak_value:.0f}), Lowest on {days[low_day]} (avg: {low_value:.0f})"
            self.insights.append({"type": "seasonality", "message": msg})
            
            insights['weekly'] = {
                "peak_day": days[peak_day],
                "low_day": days[low_day],
                "peak_avg": round(peak_value, 2),
                "low_avg": round(low_value, 2)
            }
        
        # Monthly seasonality
        self.df['month'] = pd.to_datetime(self.df[self.date_col]).dt.month
        monthly_avg = self.df.groupby('month')[self.target_col].mean()
        
        peak_month = monthly_avg.idxmax()
        low_month = monthly_avg.idxmin()
        
        months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
        msg = f"Monthly Pattern: Strong sales in {months[peak_month-1]}, Weak in {months[low_month-1]}"
        self.insights.append({"type": "seasonality", "message": msg})
        
        insights['monthly'] = {
            "peak_month": months[peak_month-1],
            "low_month": months[low_month-1]
        }
        
        return insights
    
    def identify_peak_periods(self, percentile: float = 75) -> Dict:
        """Identify peak and low demand periods."""
        threshold = self.df[self.target_col].quantile(percentile / 100)
        peak_dates = self.df[self.df[self.target_col] >= threshold][self.date_col].tolist()
        
        peak_pct = len(peak_dates) / len(self.df) * 100
        
        msg = f"Peak Sales Days: {peak_pct:.1f}% of days have sales >= {threshold:.0f}"
        self.insights.append({"type": "peak_periods", "message": msg})
        
        return {
            "peak_threshold": round(threshold, 2),
            "peak_days_pct": round(peak_pct, 2),
            "num_peak_days": len(peak_dates)
        }
    
    def calculate_volatility(self) -> Dict:
        """Calculate sales volatility (coefficient of variation)."""
        mean = self.df[self.target_col].mean()
        std = self.df[self.target_col].std()
        cv = (std / mean * 100) if mean > 0 else 0
        
        if cv < 20:
            volatility = "stable"
            msg = f"Sales are very stable (CV: {cv:.1f}%)"
        elif cv < 40:
            volatility = "moderate"
            msg = f"Sales show moderate variability (CV: {cv:.1f}%)"
        else:
            volatility = "high"
            msg = f"Sales are volatile with high variability (CV: {cv:.1f}%)"
        
        self.insights.append({"type": "volatility", "message": msg})
        
        return {
            "volatility": volatility,
            "coefficient_of_variation": round(cv, 2),
            "message": msg
        }
    
    def generate_recommendations(self) -> List[str]:
        """Generate business recommendations based on insights."""
        recommendations = []
        
        # Trend-based recommendations
        trend = self.analyze_trend()
        if trend['trend'] == 'uptrend':
            recommendations.append("✓ Sales momentum is positive - maintain current strategy and capitalize on growth")
        elif trend['trend'] == 'downtrend':
            recommendations.append("⚠ Sales are declining - investigate root causes and implement promotional campaigns")
        
        # Seasonality-based recommendations
        seasonality = self.detect_seasonality()
        if 'weekly' in seasonality:
            peak_day = seasonality['weekly']['peak_day']
            low_day = seasonality['weekly']['low_day']
            recommendations.append(f"📦 Increase inventory and staffing on {peak_day}s")
            recommendations.append(f"🎯 Run targeted promotions on {low_day}s to boost sales")
        
        if 'monthly' in seasonality:
            peak_month = seasonality['monthly']['peak_month']
            low_month = seasonality['monthly']['low_month']
            recommendations.append(f"📈 Prepare for high demand in {peak_month} with extra resources")
            recommendations.append(f"💰 Consider discount campaigns in {low_month} to stimulate demand")
        
        # Volatility-based recommendations
        volatility = self.calculate_volatility()
        if volatility['volatility'] == 'high':
            recommendations.append("⚡ High sales volatility detected - improve demand forecasting and safety stock levels")
        
        # Peak periods
        peaks = self.identify_peak_periods()
        recommendations.append(f"🎁 Focus marketing efforts on peak periods ({peaks['peak_days_pct']:.0f}% of days)")
        
        # General recommendations
        recommendations.append("📊 Monitor top-performing categories/products and allocate more budget")
        recommendations.append("🔍 Analyze customer behavior during peak periods to understand buying patterns")
        
        self.recommendations = recommendations
        return recommendations
    
    def get_all_insights(self) -> Dict:
        """Generate all insights and recommendations."""
        self.generate_recommendations()
        
        return {
            "trend": self.analyze_trend(),
            "seasonality": self.detect_seasonality(),
            "volatility": self.calculate_volatility(),
            "peak_periods": self.identify_peak_periods(),
            "raw_insights": self.insights,
            "recommendations": self.recommendations
        }
