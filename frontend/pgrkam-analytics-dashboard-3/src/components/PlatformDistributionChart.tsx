
import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { PlatformData } from '../types';

interface PlatformDistributionChartProps {
  data: PlatformData[];
}

const COLORS = ['#38bdf8', '#34d399'];

const PlatformDistributionChart: React.FC<PlatformDistributionChartProps> = ({ data }) => {
  return (
    <div style={{ width: '100%', height: 200 }}>
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={45}
            outerRadius={70}
            fill="#8884d8"
            paddingAngle={5}
            dataKey="users"
            nameKey="name"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip 
            contentStyle={{ 
                backgroundColor: 'rgba(30, 41, 59, 0.8)', 
                borderColor: '#4A5568',
                borderRadius: '0.5rem'
            }} 
            labelStyle={{ color: '#E2E8F0' }}
          />
          <Legend iconSize={10} wrapperStyle={{fontSize: '12px', color: '#CBD5E0'}} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PlatformDistributionChart;
