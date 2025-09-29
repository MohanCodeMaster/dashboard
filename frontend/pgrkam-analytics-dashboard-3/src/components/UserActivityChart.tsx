
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TimePoint } from '../types';

interface UserActivityChartProps {
  data: TimePoint[];
}

const UserActivityChart: React.FC<UserActivityChartProps> = ({ data }) => {
  return (
    <div style={{ width: '100%', height: 350 }}>
      <ResponsiveContainer>
        <LineChart
          data={data}
          margin={{
            top: 5,
            right: 20,
            left: -10,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
          <XAxis dataKey="time" tick={{ fill: '#A0AEC0' }} stroke="#718096" />
          <YAxis tick={{ fill: '#A0AEC0' }} stroke="#718096" />
          <Tooltip 
            contentStyle={{ 
                backgroundColor: 'rgba(30, 41, 59, 0.8)', 
                borderColor: '#4A5568',
                borderRadius: '0.5rem'
            }} 
            labelStyle={{ color: '#E2E8F0' }}
          />
          <Legend wrapperStyle={{ color: '#CBD5E0' }} />
          <Line type="monotone" dataKey="web" name="Web Users" stroke="#38bdf8" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="app" name="App Users" stroke="#34d399" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default UserActivityChart;
