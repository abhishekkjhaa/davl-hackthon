import React, { useState } from 'react';
import './FileUpload.css';

function FileUpload({ onUpload, loading }) {
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.name.endsWith('.csv') || file.name.endsWith('.xlsx')) {
        onUpload(file);
      } else {
        alert('Please upload a CSV or Excel file');
      }
    }
  };

  const handleChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      onUpload(e.target.files[0]);
    }
  };

  return (
    <div className="file-upload-container">
      <div className="upload-card">
        <h2>📁 Upload Your Sales Dataset</h2>
        <p>Upload CSV or Excel file with your sales data</p>

        <div
          className={`drag-drop-area ${dragActive ? 'active' : ''}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <div className="upload-icon">📤</div>
          <h3>Drag and drop your file here</h3>
          <p>or</p>
          <label className="file-input-label">
            <input
              type="file"
              accept=".csv,.xlsx,.xls"
              onChange={handleChange}
              disabled={loading}
            />
            <span className="btn btn-primary">Choose File</span>
          </label>
          <p className="file-info">
            Supported formats: CSV, XLSX
          </p>
        </div>

        <div className="requirements">
          <h3>📋 Dataset Requirements:</h3>
          <ul>
            <li>Must contain a date column</li>
            <li>Must contain a target column (Sales/Revenue)</li>
            <li>Optional: Categorical columns (Store, Product, etc.)</li>
            <li>Minimum 50 rows recommended</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default FileUpload;
