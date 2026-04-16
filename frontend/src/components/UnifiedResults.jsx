import React, { useState } from 'react';
import './UnifiedResults.css';

function UnifiedResults({ results }) {
  const [activeTab, setActiveTab] = useState('overview');

  const {
    overview,
    training,
    forecast,
    insights,
    recommendations,
    metrics,
    schema
  } = results;

  return (
    <div className="unified-results">
      <div className="results-header">
        <h2>✨ Complete Analysis & Predictions</h2>
        <p>All outputs from your ML pipeline</p>
      </div>

      <div className="tabs-navigation">
        <button
          className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          📊 Overview
        </button>
        <button
          className={`tab-btn ${activeTab === 'metrics' ? 'active' : ''}`}
          onClick={() => setActiveTab('metrics')}
        >
          📈 Model Metrics
        </button>
        <button
          className={`tab-btn ${activeTab === 'forecast' ? 'active' : ''}`}
          onClick={() => setActiveTab('forecast')}
        >
          🔮 Forecast
        </button>
        <button
          className={`tab-btn ${activeTab === 'insights' ? 'active' : ''}`}
          onClick={() => setActiveTab('insights')}
        >
          💡 Insights
        </button>
        <button
          className={`tab-btn ${activeTab === 'recommendations' ? 'active' : ''}`}
          onClick={() => setActiveTab('recommendations')}
        >
          🎯 Recommendations
        </button>
      </div>

      <div className="tabs-content">
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="tab-panel">
            <div className="section-grid">
              <div className="info-card">
                <h3>📋 Dataset Summary</h3>
                <div className="info-grid">
                  <div className="info-item">
                    <span className="label">Total Rows:</span>
                    <span className="value">{overview?.shape?.rows?.toLocaleString()}</span>
                  </div>
                  <div className="info-item">
                    <span className="label">Columns:</span>
                    <span className="value">{overview?.shape?.columns}</span>
                  </div>
                  <div className="info-item">
                    <span className="label">Missing Values:</span>
                    <span className="value">{Object.values(overview?.missing_values || {}).reduce((a, b) => a + b, 0)}</span>
                  </div>
                  <div className="info-item">
                    <span className="label">Duplicates:</span>
                    <span className="value">{overview?.duplicates}</span>
                  </div>
                </div>
              </div>

              <div className="info-card">
                <h3>🔢 Column Types</h3>
                <div className="types-list">
                  {overview?.dtypes && Object.entries(overview.dtypes).map(([col, dtype]) => (
                    <div key={col} className="type-item">
                      <span className="col-name">{col}</span>
                      <span className={`type-badge ${dtype.includes('int') || dtype.includes('float') ? 'numeric' : 'categorical'}`}>
                        {dtype}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="info-card">
                <h3>📊 Summary Statistics</h3>
                <div className="stats-list">
                  {overview?.summary_stats && Object.entries(overview.summary_stats).slice(0, 8).map(([key, stats]) => (
                    <div key={key} className="stat-category">
                      <span className="stat-category-name"><strong>{key}</strong></span>
                      {typeof stats === 'object' && stats !== null ? (
                        <div className="stats-values">
                          {Object.entries(stats).slice(0, 3).map(([statName, value]) => (
                            <div key={statName} className="stat-sub">
                              <span className="stat-label">{statName}:</span>
                              <span className="stat-value-small">{typeof value === 'number' ? value.toFixed(2) : value}</span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <span className="stat-value-small">{typeof stats === 'number' ? stats.toFixed(2) : stats}</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* METRICS TAB */}
        {activeTab === 'metrics' && (
          <div className="tab-panel">
            <div className="metrics-grid">
              {metrics?.xgboost && (
                <div className="model-metrics-card">
                  <h3>🎯 XGBoost Model</h3>
                  <div className="metrics-display">
                    <div className="metric">
                      <span className="metric-name">Mean Absolute Error (MAE)</span>
                      <span className="metric-value">{metrics.xgboost.mae?.toFixed(2)}</span>
                    </div>
                    <div className="metric">
                      <span className="metric-name">Root Mean Squared Error (RMSE)</span>
                      <span className="metric-value">{metrics.xgboost.rmse?.toFixed(2)}</span>
                    </div>
                    <div className="metric">
                      <span className="metric-name">Mean Absolute Percentage Error (MAPE)</span>
                      <span className="metric-value">{(metrics.xgboost.mape * 100)?.toFixed(2)}%</span>
                    </div>
                  </div>
                </div>
              )}

              {metrics?.linear_regression && (
                <div className="model-metrics-card">
                  <h3>📊 Linear Regression (Baseline)</h3>
                  <div className="metrics-display">
                    <div className="metric">
                      <span className="metric-name">Mean Absolute Error (MAE)</span>
                      <span className="metric-value">{metrics.linear_regression.mae?.toFixed(2)}</span>
                    </div>
                    <div className="metric">
                      <span className="metric-name">Root Mean Squared Error (RMSE)</span>
                      <span className="metric-value">{metrics.linear_regression.rmse?.toFixed(2)}</span>
                    </div>
                    <div className="metric">
                      <span className="metric-name">Mean Absolute Percentage Error (MAPE)</span>
                      <span className="metric-value">{(metrics.linear_regression.mape * 100)?.toFixed(2)}%</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="improvement-note">
              <p>
                <strong>🏆 Best Model:</strong> 
                {metrics?.xgboost?.mae < metrics?.linear_regression?.mae ? ' XGBoost' : ' Linear Regression'} performs better
              </p>
            </div>
          </div>
        )}

        {/* FORECAST TAB */}
        {activeTab === 'forecast' && (
          <div className="tab-panel">
            <div className="forecast-section">
              <h3>📈 30-Day Sales Forecast</h3>
              
              {forecast?.forecast_values && (
                <div className="forecast-container">
                  <div className="forecast-stats">
                    <div className="forecast-stat">
                      <span>Max Predicted:</span>
                      <strong>{Math.max(...forecast.forecast_values).toFixed(0)}</strong>
                    </div>
                    <div className="forecast-stat">
                      <span>Min Predicted:</span>
                      <strong>{Math.min(...forecast.forecast_values).toFixed(0)}</strong>
                    </div>
                    <div className="forecast-stat">
                      <span>Average Predicted:</span>
                      <strong>{(forecast.forecast_values.reduce((a, b) => a + b, 0) / forecast.forecast_values.length).toFixed(0)}</strong>
                    </div>
                  </div>

                  <div className="forecast-table">
                    <table>
                      <thead>
                        <tr>
                          <th>Date</th>
                          <th>Forecasted Sales</th>
                        </tr>
                      </thead>
                      <tbody>
                        {forecast.forecast_dates?.map((date, idx) => (
                          <tr key={idx}>
                            <td>{date}</td>
                            <td className="value">{forecast.forecast_values[idx]?.toFixed(2)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* INSIGHTS TAB */}
        {activeTab === 'insights' && (
          <div className="tab-panel">
            <div className="insights-container">
              {insights?.trend && (
                <div className="insight-card">
                  <h3>📉 Trend Analysis</h3>
                  <div className="insight-content">
                    <p className="trend-status">{insights.trend.message}</p>
                    <p className="trend-change">Change: <strong>{insights.trend.change_pct > 0 ? '+' : ''}{insights.trend.change_pct}%</strong></p>
                  </div>
                </div>
              )}

              {insights?.seasonality && (
                <div className="insight-card">
                  <h3>🔄 Seasonality Patterns</h3>
                  <div className="insight-content">
                    {insights.seasonality.weekly && (
                      <div className="pattern">
                        <p><strong>Weekly:</strong> Peak on {insights.seasonality.weekly.peak_day} ({insights.seasonality.weekly.peak_avg?.toFixed(0)}), Low on {insights.seasonality.weekly.low_day}</p>
                      </div>
                    )}
                    {insights.seasonality.monthly && (
                      <div className="pattern">
                        <p><strong>Monthly:</strong> Strong in {insights.seasonality.monthly.peak_month}, Weak in {insights.seasonality.monthly.low_month}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {insights?.volatility && (
                <div className="insight-card">
                  <h3>📊 Volatility Analysis</h3>
                  <div className="insight-content">
                    <p>{insights.volatility.message}</p>
                    <p className="volatility-score">Coefficient of Variation: <strong>{insights.volatility.coefficient_of_variation?.toFixed(2)}%</strong></p>
                  </div>
                </div>
              )}

              {insights?.peak_periods && (
                <div className="insight-card">
                  <h3>🔝 Peak Periods</h3>
                  <div className="insight-content">
                    <p>{insights.peak_periods.num_peak_days} peak sales days identified ({insights.peak_periods.peak_days_pct?.toFixed(1)}% of data)</p>
                    <p>Threshold: <strong>{insights.peak_periods.peak_threshold?.toFixed(0)}</strong></p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* RECOMMENDATIONS TAB */}
        {activeTab === 'recommendations' && (
          <div className="tab-panel">
            <div className="recommendations-container">
              <h3>🎯 Business Recommendations</h3>
              <div className="recommendations-list">
                {recommendations && Array.isArray(recommendations) ? (
                  recommendations.map((rec, idx) => (
                    <div key={idx} className="recommendation-item">
                      <span className="rec-icon">→</span>
                      <p>{rec}</p>
                    </div>
                  ))
                ) : recommendations ? (
                  <div className="recommendation-item">
                    <span className="rec-icon">→</span>
                    <p>{recommendations}</p>
                  </div>
                ) : (
                  <p>No recommendations available</p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="results-actions">
        <button className="btn btn-secondary" onClick={() => window.location.reload()}>
          🔄 Upload New File
        </button>
        <button className="btn btn-success" onClick={() => {
          const data = JSON.stringify(results, null, 2);
          const element = document.createElement('a');
          element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(data));
          element.setAttribute('download', 'analysis_results.json');
          element.style.display = 'none';
          document.body.appendChild(element);
          element.click();
          document.body.removeChild(element);
        }}>
          💾 Download Results
        </button>
      </div>
    </div>
  );
}

export default UnifiedResults;
