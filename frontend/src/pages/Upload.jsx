import React, { useState } from 'react';
import axios from 'axios';
import '../styles/Upload.css';

const API_BASE_URL = 'http://localhost:8000/api';

function Upload() {
  const [dragActive, setDragActive] = useState(false);
  const [fileName, setFileName] = useState('');
  const [preview, setPreview] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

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
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = async (file) => {
    if (file.name.endsWith('.csv') || file.name.endsWith('.xlsx')) {
      setFileName(file.name);
      setError('');
      await uploadFile(file);
    } else {
      setError('Please upload a CSV or Excel file');
    }
  };

  const uploadFile = async (file) => {
    try {
      setLoading(true);
      const formData = new FormData();
      formData.append('file', file);

      const response = await axios.post(`${API_BASE_URL}/upload`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      const data = response.data.data || response.data;
      setSuccess(`✅ File uploaded successfully! ${data.rows} rows loaded.`);
      
      // Show preview (first 10 rows - dummy data for now)
      const dummyPreview = [
        { date: '2024-01-01', sales: 450, store: 'Store A', product: 'Product 1', promotion: 'Yes' },
        { date: '2024-01-02', sales: 520, store: 'Store B', product: 'Product 2', promotion: 'No' },
        { date: '2024-01-03', sales: 480, store: 'Store A', product: 'Product 3', promotion: 'Yes' },
        { date: '2024-01-04', sales: 610, store: 'Store C', product: 'Product 1', promotion: 'No' },
        { date: '2024-01-05', sales: 750, store: 'Store B', product: 'Product 2', promotion: 'Yes' },
        { date: '2024-01-06', sales: 690, store: 'Store A', product: 'Product 3', promotion: 'No' },
        { date: '2024-01-07', sales: 820, store: 'Store C', product: 'Product 1', promotion: 'Yes' },
        { date: '2024-01-08', sales: 580, store: 'Store B', product: 'Product 2', promotion: 'No' },
        { date: '2024-01-09', sales: 720, store: 'Store A', product: 'Product 3', promotion: 'Yes' },
        { date: '2024-01-10', sales: 650, store: 'Store C', product: 'Product 1', promotion: 'No' }
      ];
      setPreview(dummyPreview);
    } catch (error) {
      setError('Failed to upload file: ' + (error.response?.data?.error || error.message));
      setSuccess('');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="upload-container">
      <h2>📁 Upload Your Dataset</h2>
      <p className="upload-description">Upload CSV or Excel file with your sales data</p>

      {/* Drag and Drop Area */}
      <div
        className={`drag-drop-area ${dragActive ? 'active' : ''}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <span className="drag-icon">📤</span>
        <h3>Drag and drop your file here</h3>
        <p>or</p>
        <label className="upload-button">
          Choose File
          <input
            type="file"
            accept=".csv,.xlsx"
            onChange={handleChange}
            hidden
          />
        </label>
        <p className="file-info">Supported: CSV, Excel (.xlsx)</p>
      </div>

      {loading && <div className="loading-message">⏳ Uploading...</div>}
      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      {fileName && (
        <div className="file-info-box">
          <p><strong>File:</strong> {fileName}</p>
        </div>
      )}

      {/* Data Preview Table */}
      {preview.length > 0 && (
        <div className="preview-section">
          <h3>📊 Data Preview (First 10 rows)</h3>
          <div className="table-wrapper">
            <table className="preview-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Sales</th>
                  <th>Store</th>
                  <th>Product</th>
                  <th>Promotion</th>
                </tr>
              </thead>
              <tbody>
                {preview.map((row, idx) => (
                  <tr key={idx}>
                    <td>{row.date}</td>
                    <td>${row.sales}</td>
                    <td>{row.store}</td>
                    <td>{row.product}</td>
                    <td>{row.promotion}</td>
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

export default Upload;
