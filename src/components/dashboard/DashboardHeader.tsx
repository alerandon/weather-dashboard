import type React from "react";

const DashboardHeader: React.FC = () => (
  <header className="mb-8">
    <h1 className="text-4xl font-bold text-gray-800">Weather Dashboard</h1>
    <p className="text-gray-600">
      Analyzing weather patterns for selected location
    </p>
  </header>
);

export default DashboardHeader;
