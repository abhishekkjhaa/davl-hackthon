import React, { useState } from 'react';
import axios from 'axios';
import './ForecastPanel.css';

const API_BASE_URL = 'http://localhost:8000/api';

function ForecastPanel() {
  const [daysAhead, setDaysAhead] = useState(30);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleForecast = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await axios.post(`${API_BASE_URL}/forecast`, {
        days_ahead: daysAhead
      });

      setForecast(response.data.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Forecasting failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="forecast-panel">
      <h2>📈 Sales Forecast</h2>

      <form onSubmit={handleForecast} className="forecast-form">
        <label>
          <strong>Forecast Horizon (Days)</strong>
          <input
            type="number"
            min="1"
            max="365"
            value={daysAhead}
            onChange={(e) => setDaysAhead(parseInt(e.target.value))}
          />
        </label>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Generating Forecast...' : 'Generate Forecast'}
        </button>
      </form>

      {error && <div className="error-message">{error}</div>}

      {forecast && (
        <div className="forecast-results">
          <h3>Forecast Results</h3>
          <div className="forecast-chart-placeholder">
            <p>📊 Forecast Chart (integrate with Recharts for real visualization)</p>
            <div className="forecast-stats">
              <p>Total days forecasted: {forecast.forecast_values.length}</p>
              <p>Average predicted value: {(
                forecast.forecast_values.reduce((a, b) => a + b, 0) / forecast.forecast_values.length
              ).toFixed(2)}</p>
              <p>Max predicted value: {Math.max(...forecast.forecast_values).toFixed(2)}</p>
              <p>Min predicted value: {Math.min(...forecast.forecast_values).toFixed(2)}</p>
            </div>
          </div>
          
          <div className="forecast-table">
            <h4>Detailed Forecast</h4>
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Predicted Sales</th>
                </tr>
              </thead>
              <tbody>
                {forecast.forecast_dates?.slice(0, 10).map((date, idx) => (
                  <tr key={idx}>
                    <td>{date}</td>
                    <td>{forecast.forecast_values[idx].toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {forecast.forecast_dates?.length > 10 && (
              <p className="more-rows">... and {forecast.forecast_dates.length - 10} more rows</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default ForecastPanel;
