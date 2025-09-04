import { format, getMonth, getWeek, parseISO } from "date-fns";
import { useMemo } from "react";
import type { IWeatherApiResponse } from "@/types/api";

export const useChartData = (
  data: IWeatherApiResponse | null,
  dimension: string,
) => {
  const processedData = useMemo(() => {
    if (!data?.days) {
      return {
        trendData: { labels: [], datasets: [] },
        topNDaysData: { labels: [], datasets: [] },
        weeklyAvgData: { labels: [], datasets: [] },
        monthlyAvgData: { labels: [], datasets: [] },
        summary: { avg: 0, max: 0, min: 0, change: "0%" },
      };
    }

    const logs = data.days;
    const chartData = logs.map((log) => log[dimension] as number);

    // 1. Trend Chart
    const trendData = {
      labels: logs.map((log) => format(parseISO(log.datetime), "MM/dd")),
      datasets: [
        {
          label: `Daily ${dimension}`,
          data: chartData,
          borderColor: "rgb(75, 192, 192)",
          backgroundColor: "rgba(75, 192, 192, 0.5)",
        },
      ],
    };

    // 2. Top-N Chart
    const top5 = [...logs]
      .sort((a, b) => (b[dimension] as number) - (a[dimension] as number))
      .slice(0, 5);

    const topNDaysData = {
      labels: top5.map((log) => format(parseISO(log.datetime), "MM/dd")),
      datasets: [
        {
          label: `Top 5 Days by ${dimension}`,
          data: top5.map((log) => log[dimension] as number),
          backgroundColor: "rgba(255, 99, 132, 0.5)",
        },
      ],
    };

    // 3. Weekly Average
    const weeklyData: { [week: number]: { total: number; count: number } } = {};
    logs.forEach((log) => {
      const week = getWeek(parseISO(log.datetime));
      if (!weeklyData[week]) {
        weeklyData[week] = { total: 0, count: 0 };
      }
      weeklyData[week].total += log[dimension] as number;
      weeklyData[week].count++;
    });

    const weeklyAvgData = {
      labels: Object.keys(weeklyData).map((week) => `Week ${week}`),
      datasets: [
        {
          label: `Weekly Average ${dimension}`,
          data: Object.values(weeklyData).map((d) => d.total / d.count),
          backgroundColor: "rgba(54, 162, 235, 0.5)",
        },
      ],
    };

    // 4. Monthly Average
    const monthlyData: { [month: number]: { total: number; count: number } } =
      {};
    logs.forEach((log) => {
      const month = getMonth(parseISO(log.datetime));
      if (!monthlyData[month]) {
        monthlyData[month] = { total: 0, count: 0 };
      }
      monthlyData[month].total += log[dimension] as number;
      monthlyData[month].count++;
    });

    const monthlyAvgData = {
      labels: Object.keys(monthlyData).map((month) =>
        new Date(2000, Number.parseInt(month)).toLocaleString("default", {
          month: "long",
        }),
      ),
      datasets: [
        {
          label: `Monthly Average ${dimension}`,
          data: Object.values(monthlyData).map((d) => d.total / d.count),
          backgroundColor: "rgba(153, 102, 255, 0.5)",
        },
      ],
    };

    // Summary Cards
    const total = chartData.reduce((acc, val) => acc + val, 0);
    const avg = chartData.length > 0 ? total / chartData.length : 0;
    const max = chartData.length > 0 ? Math.max(...chartData) : 0;
    const min = chartData.length > 0 ? Math.min(...chartData) : 0;
    const change =
      chartData.length > 1
        ? ((chartData[chartData.length - 1] - chartData[0]) / chartData[0]) *
          100
        : 0;

    const summary = {
      avg: avg.toFixed(2),
      max: max.toFixed(2),
      min: min.toFixed(2),
      change: `${change.toFixed(2)}%`,
    };

    return { trendData, topNDaysData, weeklyAvgData, monthlyAvgData, summary };
  }, [data, dimension]);

  return processedData;
};
