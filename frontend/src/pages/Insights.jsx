import React from 'react';
import '../styles/Insights.css';

function Insights() {
  const detailedInsights = [
    {
      title: '📈 Sales Trend',
      description: 'Sales show a consistent upward trend with 12.5% average growth month-over-month. The growth is particularly strong in Q4.'
    },
    {
      title: '⏰ Time Patterns',
      description: 'Peak sales occur on weekends, specifically Saturdays and Sundays. Weekday sales are 30% lower on average.'
    },
    {
      title: '🎯 Top Categories',
      description: 'Electronics leads with 35% of total sales, followed by Clothing at 22% and Home goods at 18%.'
    },
    {
      title: '🌍 Geographic Data',
      description: 'Store A consistently outperforms with 40% higher sales than the average. Store C shows potential for growth.'
    },
    {
      title: '💰 Revenue Metrics',
      description: 'Total revenue: $45,230 | Average transaction: $502 | Highest single sale: $5,200'
    },
    {
      title: '📊 Volatility',
      description: 'Sales volatility: 23% (coefficient of variation). Relatively stable with predictable patterns.'
    }
  ];

  return (
    <div className="insights-container">
      <h2>💡 Detailed Insights & Analysis</h2>
      <p className="insights-intro">Deep dive into your sales data patterns and trends</p>

      <div className="insights-grid">
        {detailedInsights.map((insight, idx) => (
          <div key={idx} className="insight-card">
            <h3>{insight.title}</h3>
            <p>{insight.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Insights;
