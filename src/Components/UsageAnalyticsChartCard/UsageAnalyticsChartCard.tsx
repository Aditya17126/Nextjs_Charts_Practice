"use client";
import React from 'react';
import styles from "./usageAnalyticsChartCard.module.css";
import { DoughnutChart } from '../Doughnut';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Filler,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';
import LineChart from '../LineChart';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Filler,
  Title,
  Tooltip,
  Legend
);

/* ────────────────────────────────────────────
   TYPE DEFINITIONS
   ──────────────────────────────────────────── */

interface LegendItem {
  label: string;
  value: number;
  percent: string;
  color: string;
}

interface FrequencyItem {
  label: string;
  value: number;
  color: string;
}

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

interface BarDataset {
  label: string;
  data: number[];
  backgroundColor: string;
  borderColor?: string;
  borderWidth?: number;
  borderRadius?: number;
}

/* ── Card type: "doughnut" ── */
export interface DoughnutCardConfig {
  type: "doughnut";
  title: string;
  doughnut: {
    data: number[];
    labels: string[];
    colors: string[];
  };
  centerText: string;
  centerSubText: string;
  legends: LegendItem[];
}

/* ── Card type: "frequency" ── */
export interface FrequencyCardConfig {
  type: "frequency";
  title: string;
  items: FrequencyItem[];
}

/* ── Card type: "bar" ── */
export interface BarCardConfig {
  type: "bar";
  title: string;
  labels: string[];
  datasets: BarDataset[];
}

/* ── Card type: "line" ── */
export interface LineCardConfig {
  type: "line";
  title: string;
  labels: string[];
  datasets: LineDataset[];
}

export type CardConfig = DoughnutCardConfig | FrequencyCardConfig | BarCardConfig | LineCardConfig;

/* ────────────────────────────────────────────
   COMPONENT
   ──────────────────────────────────────────── */

const UsageAnalyticsChartCard = ({ card }: { card: CardConfig; idx?: number }) => {

  /* ── DOUGHNUT CARD ── */
  if (card.type === "doughnut") {
    return (
      <div className={styles.cardMainContainer}>
        <h2 className={styles.cardTitle}>{card.title}</h2>
        <div className={styles.doughnutBody}>
          <div className={styles.doughnutChart}>
            <DoughnutChart data={card.doughnut.data} labels={card.doughnut.labels} colors={card.doughnut.colors} />
            <div className={styles.chartCenterText}>
              <span className={styles.centerValue}>{card.centerText}</span>
              <span className={styles.centerLabel}>{card.centerSubText}</span>
            </div>
          </div>
          <div className={styles.doughnutLegendGrid}>
            {card.legends.map((item, i) => (
              <div className={styles.legendGridItem} key={i} style={{ boxShadow : `-4px 0px 0px ${item.color}` }}>
                {/* <span className={styles.legendDot} style={{ backgroundColor: item.color }} /> */}
                <span className={styles.legendLabel}>{item.label}</span>
                <span className={styles.legendPercent}>{item.percent}</span>
                <span className={styles.legendVal}>{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  /* ── FREQUENCY CARD (progress bars) ── */
  if (card.type === "frequency") {
    const maxVal = Math.max(...card.items.map(i => i.value));
    return (
      <div className={styles.cardMainContainer}>
        <h2 className={styles.cardTitle}>{card.title}</h2>
        <div className={styles.frequencyList}>
          {card.items.map((item, i) => (
            <div className={styles.frequencyRow} key={i}>
              <span className={styles.freqLabel}>{item.label}</span>
              <div className={styles.freqBarTrack}>
                <div
                  className={styles.freqBarFill}
                  style={{
                    width: `${(item.value / maxVal) * 100}%`,
                    backgroundColor: item.color,
                  }}
                />
              </div>
              <span className={styles.freqValue}>{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  /* ── BAR CARD ── */
  if (card.type === "bar") {
    const chartData = {
      labels: card.labels,
      datasets: card.datasets.map(ds => ({
        label: ds.label,
        data: ds.data,
        backgroundColor: ds.backgroundColor,
        borderColor: ds.borderColor || ds.backgroundColor,
        borderWidth: ds.borderWidth ?? 0,
        borderRadius: ds.borderRadius ?? 4,
      })),
    };
    const options = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false }, title: { display: false } },
      scales: {
        x: { grid: { display: false } },
        y: { beginAtZero: true, grid: { color: "#f0f0f0" } },
      },
    };
    return (
      <div className={styles.cardMainContainer}>
        <h2 className={styles.cardTitle}>{card.title}</h2>
        <div className={styles.chartFull}>
          <Bar data={chartData} options={options} />
        </div>
      </div>
    );
  }

  /* ── LINE CARD ── */
  if (card.type === "line") {
    const chartData = {
      labels: card.labels,
      datasets: card.datasets.map(ds => ({
        label: ds.label,
        data: ds.data,
        borderColor: ds.borderColor,
        backgroundColor: ds.backgroundColor,
        fill: ds.fill ?? false,
        borderDash: ds.borderDash ?? [],
        tension: ds.tension ?? 0.4,
        pointRadius: ds.pointRadius ?? 0,
      })),
    };
    const options = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: "top" as const, labels: { usePointStyle: true, pointStyle: "circle", padding: 16, font: { size: 11 } } },
        title: { display: false },
      },
      scales: {
        x: { grid: { color: "#f0f0f0" } },
        y: { grid: { color: "#f0f0f0" } },
      },
    };
    return (
      <div className={styles.cardMainContainer}>
        <h2 className={styles.cardTitle}>{card.title}</h2>
        <div className={styles.chartFull}>
          {/* <Line data={chartData} options={options} /> */}
          <LineChart labels={card.labels} datasets={card.datasets} />
        </div>
      </div>
    );
  }

  return null;
};

export default UsageAnalyticsChartCard;
