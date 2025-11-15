import React from 'react';

interface KPICardProps {
  title: string;
  value: number;
}

const KPICard: React.FC<KPICardProps> = ({ title, value }) => (
  <div className="bg-white shadow rounded p-4 flex flex-col items-center">
    <p className="text-gray-500">{title}</p>
    <p className="text-2xl font-bold">{value}</p>
  </div>
);

export default KPICard;
