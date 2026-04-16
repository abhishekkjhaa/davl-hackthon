import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

function InsightsPanel() {
  const [insights, setInsights] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchInsights();
  }, []);

  const fetchInsights = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await axios.get(`${API_BASE_URL}/insights`);
      setInsights(response.data.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch insights');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="insights-panel"><p>Loading insights...</p></div>;
  if (error) return <div className="insights-panel error">{error}</div>;
  if (!insights) return null;

  return (
    <div className="insights-panel">
      <h2>🧠 Smart Insights</h2>

      <div className="insights-grid">
        {insights.trend && (
          <div className="insight-card trend-card">
            <h3>📊 Trend Analysis</h3>
            <p className="insight-message">{insights.trend.message}</p>
            <div className="insight-metrics">
              <p>Change: <strong>{insights.trend.change_pct}%</strong></p>
              <p>Status: <strong>{insights.trend.trend.toUpperCase()}</strong></p>
            </div>
          </div>
        )}

        {insights.volatility && (
          <div className="insight-card volatility-card">
            <h3>⚡ Sales Volatility</h3>
            <p className="insight-message">{insights.volatility.message}</p>
            <div className="insight-metrics">
              <p>CV: <strong>{insights.volatility.coefficient_of_variation}%</strong></p>
              <p>Type: <strong>{insights.volatility.volatility.toUpperCase()}</strong></p>
            </div>
          </div>
        )}

        {insights.seasonality?.weekly && (
          <div className="insight-card seasonality-card">
            <h3>📅 Weekly Seasonality</h3>
            <div className="insight-metrics">
              <p>Peak: <strong>{insights.seasonality.weekly.peak_day}</strong></p>
              <p>Peak Avg: <strong>{insights.seasonality.weekly.peak_avg}</strong></p>
              <p>Low: <strong>{insights.seasonality.weekly.low_day}</strong></p>
              <p>Low Avg: <strong>{insights.seasonality.weekly.low_avg}</strong></p>
            </div>
          </div>
        )}

        {insights.seasonality?.monthly && (
          <div className="insight-card seasonality-card">
            <h3>📆 Monthly Seasonality</h3>
            <div className="insight-metrics">
              <p>Peak Month: <strong>{insights.seasonality.monthly.peak_month}</strong></p>
              <p>Low Month: <strong>{insights.seasonality.monthly.low_month}</strong></p>
            </div>
          </div>
        )}

        {insights.peak_periods && (
          <div className="insight-card peak-card">
            <h3>🎯 Peak Periods</h3>
            <div className="insight-metrics">
              <p>Peak Days: <strong>{insights.peak_periods.peak_days_pct}%</strong></p>
              <p>Threshold: <strong>{insights.peak_periods.peak_threshold}</strong></p>
              <p>Count: <strong>{insights.peak_periods.num_peak_days}</strong></p>
            </div>
          </div>
        )}
      </div>

      <div className="raw-insights">
        <h3>💡 Key Findings</h3>
        <ul>
          {insights.raw_insights?.map((insight, idx) => (
            <li key={idx}>{insight.message}</li>
          ))}
        </ul>
      </div>

      <button className="btn btn-secondary" onClick={fetchInsights}>
        Refresh Insights
      </button>
    </div>
  );
}

export default InsightsPanel;
