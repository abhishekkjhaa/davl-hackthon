import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import '../styles/Charts.css';

function SalesChart({ data }) {
  const chartData = data.length > 0 ? data : [
    { date: 'Jan 1', sales: 400 },
    { date: 'Jan 5', sales: 520 },
    { date: 'Jan 10', sales: 480 },
    { date: 'Jan 15', sales: 610 },
    { date: 'Jan 20', sales: 750 },
    { date: 'Jan 25', sales: 690 },
    { date: 'Jan 30', sales: 820 }
  ];

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Line
          type="monotone"
          dataKey="sales"
          stroke="#667eea"
          strokeWidth={2}
          dot={{ fill: '#667eea', r: 5 }}
          activeDot={{ r: 7 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

export default SalesChart;
