
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-gray-800/50 backdrop-blur-sm shadow-lg sticky top-0 z-10 p-4 border-b border-gray-700">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-brand-gold rounded-full flex items-center justify-center font-bold text-brand-blue text-xl">
                P
            </div>
            <div>
                <h1 className="text-xl sm:text-2xl font-bold text-brand-gold tracking-wider">
                    PGRKAM Analytics
                </h1>
                <p className="text-xs text-gray-400">Punjab Ghar Ghar Rozgar and Karobar Mission</p>
            </div>
        </div>
        <div className="text-sm text-gray-300 hidden md:block">
            Real-time User Engagement Dashboard
        </div>
      </div>
    </header>
  );
};

export default Header;
