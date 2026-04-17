"use client";

import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

// Register ChartJS components required for a Line chart
ChartJS.register(
  CategoryScale, // Handles x-axis labels like red, blue, yellow
  LinearScale, // Handles y-axis values
  PointElement, // Handles the points on the line
  LineElement, // Handles the line itself
  Title, // Handles the title of the chart
  Tooltip, // Handles the tooltip that appears when hovering over a point
  Legend // Handles the legend of the chart
);

interface LineChartProps {
  data: number[];
  labels: string[];
}

export const LineChart = ({ data, labels }: LineChartProps) => {
  const chartData = {
    labels: labels,
    datasets: [
      {
        label: 'Monthly Users',
        data: data,
        borderColor: 'rgba(75, 192, 192, 1)',
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        tension: 0.3, // Adds a slight curve to the line
      },
      {
        label: 'Yearly Users',
        data: [10, 20, 30, 40, 50, 60],
        borderColor: 'rgba(255, 99, 132, 1)',
        backgroundColor: 'rgba(255, 99, 132, 0.2)',
        tension: 0.3, // Adds a slight curve to the line
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: 'Line Chart Example',
      },
    },
  };

  return <Line data={chartData} options={options} />;
};
