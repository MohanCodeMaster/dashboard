
import React from 'react';

interface KpiCardProps {
  title: string;
  value: string;
  change: number;
  icon: React.ReactNode;
}

const KpiCard: React.FC<KpiCardProps> = ({ title, value, change, icon }) => {
  const isPositive = change >= 0;
  const changeColor = isPositive ? 'text-green-400' : 'text-red-400';
  const changeSign = isPositive ? '+' : '';

  return (
    <div className="bg-gray-800/70 p-5 rounded-xl shadow-lg border border-gray-700 flex flex-col justify-between">
        <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-gray-400">{title}</p>
            {icon}
        </div>
        <div>
            <p className="text-3xl font-bold text-gray-100 mt-2">{value}</p>
            <p className={`text-sm font-semibold mt-1 ${changeColor}`}>
                {changeSign}{change.toFixed(2)}% vs last period
            </p>
        </div>
    </div>
  );
};

export default KpiCard;
