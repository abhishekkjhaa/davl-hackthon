import React, { useState, useEffect } from 'react';
import axios from 'axios';
import StatCard from '../components/StatCard';
import SalesChart from '../components/SalesChart';
import CategoryChart from '../components/CategoryChart';
import ForecastSection from '../components/ForecastSection';
import InsightsPanel from '../components/InsightsPanel';
import RecommendationsPanel from '../components/RecommendationsPanel';
import '../styles/Dashboard.css';

const API_BASE_URL = 'http://localhost:8000/api';

function Dashboard() {
  const [stats, setStats] = useState({
    totalSales: 0,
    avgSales: 0,
    growth: 0,
    totalRecords: 0
  });
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const summaryResponse = await axios.get(`${API_BASE_URL}/summary`);
      const data = summaryResponse.data.data || summaryResponse.data;
      
      setStats({
        totalSales: data.total_sales || 0,
        avgSales: data.avg_sales || 0,
        growth: data.growth || 0,
        totalRecords: data.total_records || 0
      });

      // Fetch chart data (sample for now)
      const mockChartData = generateMockChartData();
      setChartData(mockChartData);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      // Use dummy data for development
      setStats({
        totalSales: 45230,
        avgSales: 502,
        growth: 12.5,
        totalRecords: 90
      });
      setChartData(generateMockChartData());
    } finally {
      setLoading(false);
    }
  };

  const generateMockChartData = () => {
    return [
      { date: 'Jan 1', sales: 400 },
      { date: 'Jan 5', sales: 520 },
      { date: 'Jan 10', sales: 480 },
      { date: 'Jan 15', sales: 610 },
      { date: 'Jan 20', sales: 750 },
      { date: 'Jan 25', sales: 690 },
      { date: 'Jan 30', sales: 820 }
    ];
  };

  if (loading) {
    return (
      <div className="dashboard-loader">
        <div className="spinner"></div>
        <p>Loading Dashboard...</p>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      {/* ROW 1: STATS CARDS */}
      <div className="stats-grid">
        <StatCard
          title="Total Sales"
          value={`$${stats.totalSales.toLocaleString()}`}
          description="Total revenue from dataset"
          icon="💰"
        />
        <StatCard
          title="Average Sales"
          value={`$${stats.avgSales.toFixed(2)}`}
          description="Mean sales value"
          icon="📊"
        />
        <StatCard
          title="Growth %"
          value={`${stats.growth.toFixed(1)}%`}
          description="Growth rate"
          icon="📈"
        />
        <StatCard
          title="Total Records"
          value={stats.totalRecords}
          description="Number of data points"
          icon="🗂️"
        />
      </div>

      {/* ROW 2: CHARTS */}
      <div className="charts-grid">
        <div className="chart-container">
          <h3>📈 Sales Over Time</h3>
          <SalesChart data={chartData} />
        </div>
        <div className="chart-container">
          <h3>🏪 Category Comparison</h3>
          <CategoryChart />
        </div>
      </div>

      {/* ROW 3: FORECAST */}
      <div className="forecast-container">
        <ForecastSection />
      </div>

      {/* ROW 4: INSIGHTS & RECOMMENDATIONS */}
      <div className="insights-grid">
        <div className="insights-container">
          <InsightsPanel />
        </div>
        <div className="recommendations-container">
          <RecommendationsPanel />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
