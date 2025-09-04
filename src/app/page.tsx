"use client";

import { useState } from "react";
import DashboardContent from "@/components/dashboard/DashboardContent";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import FilterComponent from "@/components/dashboard/FilterComponent";
import StatusDisplay from "@/components/ui/StatusDisplay";
import { useChartData } from "@/hooks/useChartData";
import { useWeather } from "@/hooks/useWeather";
import type { IWeatherLog } from "@/types/api";
import type { IFilters } from "@/types/filters";
import { DEFAULT_FILTERS } from "@/utils/constants";

export default function Home() {
  const [filters, setFilters] = useState<IFilters>(DEFAULT_FILTERS);
  const [drillDownData, setDrillDownData] = useState<IWeatherLog[] | null>(
    null,
  );

  const { data, loading, error, refetch } = useWeather(filters);
  const { trendData, topNDaysData, weeklyAvgData, monthlyAvgData, summary } =
    useChartData(data, filters.dimension);

  const handleFilterChange = (newFilters: IFilters) => {
    setFilters(newFilters);
    setDrillDownData(null);
  };

  const handleBarClick = (elements: { index: number }[]) => {
    if (elements.length === 0 || !data?.days) return;
    const elementIndex = elements[0].index;

    const top5 = [...data.days]
      .sort(
        (a, b) =>
          (b[filters.dimension] as number) - (a[filters.dimension] as number),
      )
      .slice(0, 5);

    const clickedData = top5[elementIndex];
    if (clickedData) {
      setDrillDownData([clickedData]);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center bg-gray-50 p-4 sm:p-8 md:p-12">
      <div className="w-full max-w-7xl">
        <DashboardHeader />
        <FilterComponent
          initialFilters={filters}
          onFilterChange={handleFilterChange}
        />
        <StatusDisplay loading={loading} error={error} refetch={refetch} />
        {!loading && !error && data && (
          <DashboardContent
            summary={summary}
            trendData={trendData}
            topNDaysData={topNDaysData}
            weeklyAvgData={weeklyAvgData}
            monthlyAvgData={monthlyAvgData}
            filters={filters}
            handleBarClick={handleBarClick}
            drillDownData={drillDownData}
          />
        )}
      </div>
    </main>
  );
}
