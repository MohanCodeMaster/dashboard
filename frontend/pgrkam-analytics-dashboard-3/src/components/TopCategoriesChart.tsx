
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { CategoryData } from '../types';

interface TopCategoriesChartProps {
  data: CategoryData[];
}

const TopCategoriesChart: React.FC<TopCategoriesChartProps> = ({ data }) => {
  const chartData = [...data].sort((a, b) => a.views - b.views).slice(-7);

  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <BarChart 
            layout="vertical" 
            data={chartData}
            margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" horizontal={false} />
          <XAxis type="number" tick={{ fill: '#A0AEC0' }} stroke="#718096" />
          <YAxis 
            type="category" 
            dataKey="name" 
            width={80}
            tick={{ fill: '#A0AEC0', fontSize: 12 }} 
            stroke="#718096"
          />
          <Tooltip 
            cursor={{fill: 'rgba(100, 116, 139, 0.1)'}}
            contentStyle={{ 
                backgroundColor: 'rgba(30, 41, 59, 0.8)', 
                borderColor: '#4A5568',
                borderRadius: '0.5rem'
            }} 
            labelStyle={{ color: '#E2E8F0' }}
          />
          <Bar dataKey="views" name="Views" fill="#60a5fa" barSize={20} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TopCategoriesChart;
