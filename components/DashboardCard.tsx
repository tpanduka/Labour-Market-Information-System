
import React from 'react';

interface DashboardCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
}

const DashboardCard: React.FC<DashboardCardProps> = ({ title, value, icon }) => {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center space-x-4 border border-transparent hover:border-secondary/50 dark:hover:border-secondary">
      <div className="p-3 bg-secondary/10 rounded-full">
        {icon}
      </div>
      <div>
        <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium">{title}</h3>
        <p className="text-2xl font-bold text-dark dark:text-white">{value}</p>
      </div>
    </div>
  );
};

export default DashboardCard;