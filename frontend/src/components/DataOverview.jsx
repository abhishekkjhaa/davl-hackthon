import React from 'react';
import './DataOverview.css';

function DataOverview({ data }) {
  if (!data) return null;

  const { shape, missing_values, duplicates, columns } = data;

  return (
    <div className="data-overview-container">
      <h2>📊 Data Overview</h2>

      <div className="overview-grid">
        <div className="stat-card">
          <h3>Total Rows</h3>
          <p className="stat-value">{shape.rows}</p>
        </div>
        <div className="stat-card">
          <h3>Columns</h3>
          <p className="stat-value">{shape.columns}</p>
        </div>
        <div className="stat-card">
          <h3>Missing Values</h3>
          <p className="stat-value">{Object.values(missing_values).reduce((a, b) => a + b, 0)}</p>
        </div>
        <div className="stat-card">
          <h3>Duplicates</h3>
          <p className="stat-value">{duplicates}</p>
        </div>
      </div>

      <div className="columns-section">
        <h3>Column Information</h3>
        <div className="columns-list">
          {columns.map((col) => (
            <div key={col} className="column-item">
              <span className="column-name">{col}</span>
              <span className="column-issues">
                {missing_values[col] > 0 && `${missing_values[col]} missing`}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default DataOverview;
