import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

function RecommendationsPanel() {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchRecommendations();
  }, []);

  const fetchRecommendations = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await axios.get(`${API_BASE_URL}/recommendations`);
      setRecommendations(response.data.data.recommendations);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch recommendations');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="recommendations-panel"><p>Loading recommendations...</p></div>;
  if (error) return <div className="recommendations-panel error">{error}</div>;

  return (
    <div className="recommendations-panel">
      <h2>💡 Business Recommendations</h2>

      <div className="recommendations-list">
        {recommendations.map((rec, idx) => (
          <div key={idx} className="recommendation-item">
            <div className="rec-icon">💼</div>
            <div className="rec-content">
              <p>{rec}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="recommendations-footer">
        <p>These recommendations are generated based on the data analysis and ML model insights.</p>
        <button className="btn btn-secondary" onClick={fetchRecommendations}>
          Refresh Recommendations
        </button>
      </div>
    </div>
  );
}

export default RecommendationsPanel;
