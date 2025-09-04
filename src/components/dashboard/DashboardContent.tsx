import { format, parseISO } from "date-fns";
import type React from "react";
import type { IWeatherLog } from "@/types/api";
import BarChart from "../charts/BarChart";
import TrendChart from "../charts/TrendChart";
import DataCard from "../ui/DataCard";

interface IDashboardContentProps {
  summary: any;
  trendData: any;
  topNDaysData: any;
  weeklyAvgData: any;
  monthlyAvgData: any;
  filters: { dimension: string };
  handleBarClick: (elements: any) => void;
  drillDownData: IWeatherLog[] | null;
}

const DashboardContent: React.FC<IDashboardContentProps> = ({
  summary,
  trendData,
  topNDaysData,
  weeklyAvgData,
  monthlyAvgData,
  filters,
  handleBarClick,
  drillDownData,
}) => (
  <>
    <div className="my-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <DataCard
        title={`Avg. ${filters.dimension}`}
        value={summary.avg}
        change={summary.change}
      />
      <DataCard title={`Max ${filters.dimension}`} value={summary.max} />
      <DataCard title={`Min ${filters.dimension}`} value={summary.min} />
    </div>

    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      <div className="rounded-lg bg-white p-4 shadow">
        <TrendChart data={trendData} title="Daily Trend" />
      </div>
      <div className="rounded-lg bg-white p-4 shadow">
        <BarChart
          data={topNDaysData}
          title="Top 5 Days"
          onClick={handleBarClick}
        />
      </div>
      <div className="rounded-lg bg-white p-4 shadow">
        <BarChart data={weeklyAvgData} title="Weekly Average" />
      </div>
      <div className="rounded-lg bg-white p-4 shadow">
        <BarChart data={monthlyAvgData} title="Monthly Average" />
      </div>
    </div>

    {drillDownData && (
      <div className="mt-8 rounded-lg bg-white p-4 shadow">
        <h3 className="mb-4 text-xl font-bold">Drill-Down Details</h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-full border-collapse text-left">
            <thead>
              <tr>
                <th className="border-b px-4 py-2">Date</th>
                <th className="border-b px-4 py-2">Temp (°C)</th>
                <th className="border-b px-4 py-2">Humidity (%)</th>
                <th className="border-b px-4 py-2">Wind (km/h)</th>
                <th className="border-b px-4 py-2">Conditions</th>
              </tr>
            </thead>
            <tbody>
              {drillDownData.map((log) => (
                <tr key={log.datetime}>
                  <td className="border-b px-4 py-2">
                    {format(parseISO(log.datetime), "yyyy-MM-dd")}
                  </td>
                  <td className="border-b px-4 py-2">{log.temp}</td>
                  <td className="border-b px-4 py-2">{log.humidity}</td>
                  <td className="border-b px-4 py-2">{log.windspeed}</td>
                  <td className="border-b px-4 py-2">{log.conditions}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    )}
  </>
);

export default DashboardContent;
