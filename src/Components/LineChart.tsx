"use client";

import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

// Register ONLY once (important)
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface LineDataset {
  label: string;
  data: number[];
  borderColor: string;
  backgroundColor: string;
  fill?: boolean | string;
  borderDash?: number[];
  tension?: number;
  pointRadius?: number;
}

interface LineChartProps {
  labels: string[];
  datasets: LineDataset[];
}

const LineChart = ({ labels, datasets }: LineChartProps) => {
  const chartData = {
    labels,
    datasets: datasets.map(ds => ({
      ...ds,
      fill: ds.fill ?? false,
      tension: ds.tension ?? 0.4,
      pointRadius: ds.pointRadius ?? 0,
      borderDash: ds.borderDash ?? [],
    })),
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: "top" as const },
      title: { display: false },
    },
  };

  return <Line data={chartData} options={options} />;
};

export default LineChart;