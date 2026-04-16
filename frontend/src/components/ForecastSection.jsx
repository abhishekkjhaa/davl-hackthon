import React, { useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import axios from 'axios';
import '../styles/ForecastSection.css';

const API_BASE_URL = 'http://localhost:8000/api';

function ForecastSection() {
  const [daysAhead, setDaysAhead] = useState(30);
  const [forecastData, setForecastData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerateForecast = async () => {
    try {
      setLoading(true);
      setError('');
      
      const response = await axios.post(`${API_BASE_URL}/forecast`, {
        days_ahead: parseInt(daysAhead)
      });

      const data = response.data.data || response.data;
      
      // Format forecast data for chart
      const formatted = data.forecast_values?.map((value, idx) => ({
        date: data.forecast_dates?.[idx] || `Day ${idx + 1}`,
        prediction: value
      })) || [];

      setForecastData(formatted);
    } catch (error) {
      console.error('Forecast error:', error);
      setError('Failed to generate forecast. Using sample data.');
      
      // Dummy forecast data
      const dummyForecast = Array.from({ length: parseInt(daysAhead) }, (_, i) => ({
        date: `Day ${i + 1}`,
        prediction: 500 + Math.random() * 200 + i * 5
      }));
      setForecastData(dummyForecast);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="forecast-section">
      <h2>🔮 Sales Forecast</h2>
      
      <div className="forecast-input-group">
        <div className="forecast-input-wrapper">
          <label>Days Ahead:</label>
          <input
            type="number"
            min="1"
            max="365"
            value={daysAhead}
            onChange={(e) => setDaysAhead(e.target.value)}
          />
        </div>
        <button
          onClick={handleGenerateForecast}
          disabled={loading}
          className="forecast-button"
        >
          {loading ? 'Generating...' : 'Generate Forecast'}
        </button>
      </div>

      {error && <div className="forecast-error">{error}</div>}

      {loading && <div className="forecast-loading"><div className="loading-spinner"></div> Generating forecast...</div>}

      {forecastData.length > 0 && (
        <div className="forecast-content">
          <div className="forecast-chart-wrapper">
            <h3>Forecast Chart</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={forecastData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="prediction"
                  stroke="#48bb78"
                  strokeWidth={2}
                  dot={{ fill: '#48bb78', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="forecast-table-wrapper">
            <h3>Forecast Details (First 10 Days)</h3>
            <table className="forecast-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Predicted Sales</th>
                </tr>
              </thead>
              <tbody>
                {forecastData.slice(0, 10).map((row, idx) => (
                  <tr key={idx}>
                    <td>{row.date}</td>
                    <td>${row.prediction.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default ForecastSection;
