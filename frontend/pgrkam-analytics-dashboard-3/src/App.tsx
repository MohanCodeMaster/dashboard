
import React from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import { useDataGenerator } from './hooks/useDataGenerator';

const App: React.FC = () => {
  const analyticsData = useDataGenerator();

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      <Header />
      <main className="p-4 sm:p-6 lg:p-8">
        {analyticsData ? (
          <Dashboard data={analyticsData} />
        ) : (
          <div className="flex justify-center items-center h-64">
            <div className="text-xl text-gray-400">Loading Analytics Data...</div>
          </div>
        )}
      </main>
      <footer className="text-center p-4 text-xs text-gray-500">
        <p>PGRKAM Analytics Dashboard &copy; 2024. Data is simulated for demonstration purposes.</p>
      </footer>
    </div>
  );
};

export default App;
