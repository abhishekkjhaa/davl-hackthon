import React, { useState } from 'react';
import axios from 'axios';
import './TrainingDashboard.css';

const API_BASE_URL = 'http://localhost:8000/api';

function TrainingDashboard({ schema, onTrain, loading }) {
  const [testSize, setTestSize] = useState(0.2);
  const [metrics, setMetrics] = useState(null);

  const handleTrain = async (e) => {
    e.preventDefault();

    const feature_columns = [
      'year', 'month', 'day', 'dayofweek', 'quarter',
      'lag_1', 'lag_7', 'lag_14', 'lag_30',
      'rolling_mean_7', 'rolling_mean_14', 'rolling_mean_30',
      'rolling_std_7', 'rolling_std_14', 'rolling_std_30',
      'rolling_min_7', 'rolling_min_14', 'rolling_min_30',
      'rolling_max_7', 'rolling_max_14', 'rolling_max_30',
      'rolling_median_7', 'rolling_median_30',
      'trend'
    ];

    onTrain({
      feature_columns: feature_columns,
      target_column: schema.target_column,
      date_column: schema.date_column,
      test_size: testSize
    });

    // Fetch metrics after training
    setTimeout(async () => {
      try {
        const metricsResponse = await axios.get(`${API_BASE_URL}/metrics`);
        setMetrics(metricsResponse.data.data);
      } catch (err) {
        console.error('Failed to fetch metrics:', err);
      }
    }, 1000);
  };

  return (
    <div className="training-container">
      <h2>🤖 Model Training</h2>

      <form onSubmit={handleTrain} className="training-form">
        <div className="form-section">
          <label>
            <strong>Test Set Size</strong>
            <p>Proportion of data for testing (0.0 - 1.0)</p>
            <input
              type="number"
              min="0"
              max="1"
              step="0.1"
              value={testSize}
              onChange={(e) => setTestSize(parseFloat(e.target.value))}
            />
            <small>{Math.round(testSize * 100)}% test, {Math.round((1 - testSize) * 100)}% train</small>
          </label>
        </div>

        <div className="features-info">
          <h3>📊 Features to be generated:</h3>
          <ul>
            <li><strong>Date Features:</strong> Year, Month, Day, Weekday, Quarter</li>
            <li><strong>Lag Features:</strong> lag_1, lag_7, lag_14, lag_30</li>
            <li><strong>Rolling Mean:</strong> windows of 7, 14, 30 days</li>
            <li><strong>Rolling Std Dev:</strong> windows of 7, 14, 30 days</li>
            <li><strong>Rolling Min/Max:</strong> windows of 7, 14, 30 days</li>
            <li><strong>Trend:</strong> Linear trend indicator</li>
          </ul>
        </div>

        <div className="models-info">
          <h3>🎯 Models to train:</h3>
          <ul>
            <li><strong>XGBoost Regressor:</strong> Primary forecasting model</li>
            <li><strong>Linear Regression:</strong> Baseline comparison</li>
          </ul>
        </div>

        <button
          type="submit"
          className="btn btn-primary btn-large"
          disabled={loading}
        >
          {loading ? 'Training Models...' : 'Start Training'}
        </button>
      </form>

      {metrics && (
        <div className="metrics-display">
          <h3>Model Metrics</h3>
          <div className="metrics-grid">
            {metrics.xgboost && (
              <div className="metric-card">
                <h4>XGBoost</h4>
                <p>MAE: {metrics.xgboost.mae.toFixed(2)}</p>
                <p>RMSE: {metrics.xgboost.rmse.toFixed(2)}</p>
                <p>MAPE: {metrics.xgboost.mape.toFixed(2)}%</p>
              </div>
            )}
            {metrics.linear_regression && (
              <div className="metric-card">
                <h4>Linear Regression</h4>
                <p>MAE: {metrics.linear_regression.mae.toFixed(2)}</p>
                <p>RMSE: {metrics.linear_regression.rmse.toFixed(2)}</p>
                <p>MAPE: {metrics.linear_regression.mape.toFixed(2)}%</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default TrainingDashboard;
