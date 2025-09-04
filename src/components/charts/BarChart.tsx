"use client";

import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Title,
  Tooltip,
} from "chart.js";
import type React from "react";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
);

interface IBarChartProps {
  data: {
    labels: string[];
    datasets: {
      label: string;
      data: number[];
      backgroundColor: string;
    }[];
  };
  title: string;
  onClick?: (elements: any) => void;
}

const BarChart: React.FC<IBarChartProps> = ({ data, title, onClick }) => {
  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top" as const,
      },
      title: {
        display: true,
        text: title,
      },
    },
    onClick: (event: any, elements: any) => {
      if (onClick && elements.length > 0) {
        onClick(elements);
      }
    },
  };

  return <Bar options={options} data={data} />;
};

export default BarChart;
