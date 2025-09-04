"use client";

import type React from "react";

interface IDataCardProps {
  title: string;
  value: string | number;
  change?: string;
}

const DataCard: React.FC<IDataCardProps> = ({ title, value, change }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <h3 className="text-gray-500 text-sm font-medium">{title}</h3>
      <p className="text-2xl font-semibold">{value}</p>
      {change && <p className="text-sm text-green-500">{change}</p>}
    </div>
  );
};

export default DataCard;
