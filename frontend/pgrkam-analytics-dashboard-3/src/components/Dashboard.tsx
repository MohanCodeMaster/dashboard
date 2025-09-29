import React from 'react';
import KpiCard from './KpiCard';
import UserActivityChart from './UserActivityChart';
import TopCategoriesChart from './TopCategoriesChart';
import PlatformDistributionChart from './PlatformDistributionChart';
import DistrictTable from './DistrictTable';
import { UsersIcon, BriefcaseIcon, CheckCircleIcon } from './IconComponents';
import { useDataGenerator } from '../hooks/useDataGenerator';  // ✅ use API hook

const Dashboard: React.FC = () => {
  const {
    activeUsers,
    newJobs,
    applications,
    platformDist,
    topCategories,
    districtDistribution,
    userActivity
  } = useDataGenerator();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
      {/* KPI Cards */}
      <KpiCard
        title="Active Users"
        value={activeUsers.toLocaleString()}
        change={0}   // TODO: add % change API if available
        icon={<UsersIcon className="w-8 h-8 text-blue-400" />}
      />
      <KpiCard
        title="New Jobs Today"
        value={newJobs.toLocaleString()}
        change={0}
        icon={<BriefcaseIcon className="w-8 h-8 text-green-400" />}
      />
      <KpiCard
        title="Applications Today"
        value={applications.toLocaleString()}
        change={0}
        icon={<CheckCircleIcon className="w-8 h-8 text-yellow-400" />}
      />

      {/* Platform Distribution */}
      <div className="md:col-span-1 lg:col-span-1 bg-gray-800/70 p-4 rounded-xl shadow-lg border border-gray-700">
        <h3 className="text-lg font-semibold text-gray-200 mb-4">Platform Distribution</h3>
        <PlatformDistributionChart data={platformDist} />
      </div>

      {/* User Activity */}
      <div className="md:col-span-2 lg:col-span-4 bg-gray-800/70 p-4 sm:p-6 rounded-xl shadow-lg border border-gray-700">
        <h3 className="text-lg font-semibold text-gray-200 mb-4">Live User Activity</h3>
        <UserActivityChart data={userActivity} />
      </div>

      {/* Top Categories */}
      <div className="md:col-span-2 lg:col-span-2 bg-gray-800/70 p-4 sm:p-6 rounded-xl shadow-lg border border-gray-700">
        <h3 className="text-lg font-semibold text-gray-200 mb-4">Most Viewed Job Categories</h3>
        <TopCategoriesChart data={topCategories} />
      </div>
      
      {/* District Distribution */}
      <div className="md:col-span-2 lg:col-span-2 bg-gray-800/70 p-4 sm:p-6 rounded-xl shadow-lg border border-gray-700">
        <h3 className="text-lg font-semibold text-gray-200 mb-4">Job Seeker Distribution by District</h3>
        <DistrictTable data={districtDistribution} />
      </div>
    </div>
  );
};

export default Dashboard;
