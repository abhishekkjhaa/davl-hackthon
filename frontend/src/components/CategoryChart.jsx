import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import '../styles/Charts.css';

function CategoryChart() {
  const categoryData = [
    { category: 'Electronics', sales: 4500 },
    { category: 'Clothing', sales: 3200 },
    { category: 'Home', sales: 2800 },
    { category: 'Sports', sales: 2100 },
    { category: 'Books', sales: 1900 },
    { category: 'Groceries', sales: 3500 }
  ];

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={categoryData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="category" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="sales" fill="#764ba2" radius={[8, 8, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export default CategoryChart;
