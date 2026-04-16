import React, { useState } from 'react';
import './Preprocessing.css';

function Preprocessing({ schema, onPreprocess, loading }) {
  const [dateColumn, setDateColumn] = useState(schema.date_column || '');
  const [targetColumn, setTargetColumn] = useState(schema.target_column || '');
  const [categoricalColumns, setCategoricalColumns] = useState(
    schema.categorical_columns || []
  );

  const handleCategoryToggle = (col) => {
    setCategoricalColumns(prev =>
      prev.includes(col) ? prev.filter(c => c !== col) : [...prev, col]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!dateColumn || !targetColumn) {
      alert('Please select date and target columns');
      return;
    }

    onPreprocess({
      date_column: dateColumn,
      target_column: targetColumn,
      categorical_columns: categoricalColumns
    });
  };

  return (
    <div className="preprocessing-container">
      <h2>⚙️ Data Preprocessing</h2>

      <form onSubmit={handleSubmit} className="preprocessing-form">
        <div className="form-section">
          <label>
            <strong>Date Column *</strong>
            <p>Select the column containing dates</p>
            <input
              type="text"
              value={dateColumn}
              onChange={(e) => setDateColumn(e.target.value)}
              placeholder="e.g., date, Date, transaction_date"
              required
            />
          </label>
        </div>

        <div className="form-section">
          <label>
            <strong>Target Column (Sales) *</strong>
            <p>Select the column you want to forecast</p>
            <input
              type="text"
              value={targetColumn}
              onChange={(e) => setTargetColumn(e.target.value)}
              placeholder="e.g., sales, revenue, amount"
              required
            />
          </label>
        </div>

        <div className="form-section">
          <strong>Categorical Columns (optional)</strong>
          <p>Select columns to be encoded for modeling</p>
          <div className="checkbox-group">
            {schema.categorical_columns?.map(col => (
              <label key={col} className="checkbox-label">
                <input
                  type="checkbox"
                  checked={categoricalColumns.includes(col)}
                  onChange={() => handleCategoryToggle(col)}
                />
                {col}
              </label>
            ))}
          </div>
        </div>

        <div className="processing-info">
          <h3>Actions to be performed:</h3>
          <ul>
            <li>✓ Remove duplicate rows</li>
            <li>✓ Convert date column to datetime</li>
            <li>✓ Handle missing values (interpolation)</li>
            <li>✓ Encode categorical variables</li>
            <li>✓ Sort by date</li>
          </ul>
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          disabled={loading}
        >
          {loading ? 'Processing...' : 'Start Preprocessing'}
        </button>
      </form>
    </div>
  );
}

export default Preprocessing;
