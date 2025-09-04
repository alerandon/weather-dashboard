"use client";

import React from "react";
import type { IFilters } from "@/types/filters";
import { DEFAULT_FILTERS, DIMENSIONS } from "@/utils/constants";

interface IFilterComponentProps {
  initialFilters?: IFilters;
  onFilterChange: (filters: IFilters) => void;
}

const FilterComponent: React.FC<IFilterComponentProps> = ({
  initialFilters = DEFAULT_FILTERS,
  onFilterChange,
}) => {
  const [location, setLocation] = React.useState<string>(
    initialFilters.location,
  );
  const [date1, setDate1] = React.useState<string>(initialFilters.date1);
  const [date2, setDate2] = React.useState<string>(initialFilters.date2);
  const [dimension, setDimension] = React.useState<string>(
    initialFilters.dimension,
  );

  const handleFilter = () => {
    onFilterChange({ location, date1, date2, dimension });
  };

  return (
    <div className="flex flex-wrap items-end gap-4 rounded-lg bg-gray-100 p-4">
      <div className="flex-grow">
        <label
          htmlFor="location"
          className="block text-sm font-medium text-gray-700"
        >
          Location
        </label>
        <input
          type="text"
          id="location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm text-gray-900"
          placeholder="e.g., London, UK"
        />
      </div>
      <div>
        <label
          htmlFor="date1"
          className="block text-sm font-medium text-gray-700"
        >
          Start Date
        </label>
        <input
          type="date"
          id="date1"
          value={date1}
          onChange={(e) => setDate1(e.target.value)}
          className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm text-gray-900"
        />
      </div>
      <div>
        <label
          htmlFor="date2"
          className="block text-sm font-medium text-gray-700"
        >
          End Date
        </label>
        <input
          type="date"
          id="date2"
          value={date2}
          onChange={(e) => setDate2(e.target.value)}
          className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm text-gray-900"
        />
      </div>
      <div>
        <label
          htmlFor="dimension"
          className="block text-sm font-medium text-gray-700"
        >
          Dimension
        </label>
        <select
          id="dimension"
          value={dimension}
          onChange={(e) => setDimension(e.target.value)}
          className="mt-1 block w-full rounded-md border border-gray-300 bg-white py-2 pl-3 pr-10 text-base focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm text-gray-900"
        >
          {DIMENSIONS.map((dim) => (
            <option key={dim.value} value={dim.value}>
              {dim.label}
            </option>
          ))}
        </select>
      </div>
      <button
        type="button"
        onClick={handleFilter}
        className="rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
      >
        Filter
      </button>
    </div>
  );
};

export default FilterComponent;
