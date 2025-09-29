
import React from 'react';
import { DistrictData } from '../types';

interface DistrictTableProps {
  data: DistrictData[];
}

const DistrictTable: React.FC<DistrictTableProps> = ({ data }) => {
  const sortedData = [...data].sort((a, b) => b.jobSeekers - a.jobSeekers);

  return (
    <div className="overflow-y-auto h-[290px]">
      <table className="w-full text-sm text-left text-gray-400">
        <thead className="text-xs text-gray-300 uppercase bg-gray-700/50 sticky top-0">
          <tr>
            <th scope="col" className="px-4 py-3">
              District
            </th>
            <th scope="col" className="px-4 py-3 text-right">
              Job Seekers
            </th>
            <th scope="col" className="px-4 py-3 text-right">
              Jobs Posted
            </th>
          </tr>
        </thead>
        <tbody>
          {sortedData.map((district) => (
            <tr key={district.name} className="border-b border-gray-700 hover:bg-gray-700/50 transition-colors">
              <th scope="row" className="px-4 py-3 font-medium text-gray-200 whitespace-nowrap">
                {district.name}
              </th>
              <td className="px-4 py-3 text-right">
                {district.jobSeekers.toLocaleString()}
              </td>
              <td className="px-4 py-3 text-right">
                {district.jobsPosted.toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DistrictTable;
