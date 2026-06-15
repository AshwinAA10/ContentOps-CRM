import React from 'react';

interface KPICardsProps {
  title: string;
  value: number | string;
  icon?: React.ReactNode;
}

export const KPICards: React.FC<KPICardsProps> = ({ title, value, icon }) => {
  return (
    <div className="bg-white rounded-lg shadow p-4">
      {icon && <div className="mb-3 h-10 w-10 flex items-center justify-center bg-indigo-100 rounded">{icon}</div>}
      <h3 className="text-sm font-medium text-gray-500">{title}</h3>
      <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
    </div>
  );
};