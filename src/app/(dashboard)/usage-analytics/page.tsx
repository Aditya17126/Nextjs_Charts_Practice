"use client"
import React, { useRef, useState } from 'react'
import styles from "./usageAnalytics.module.css";
import DateRangePicker from '@/Components/DatePicker/DatePicker';
import Carousal from '@/Components/Carousal/Carousal';
import UsageSlidePanel from '@/Components/UsageSlidePanel/UsageSlidePanel';
import type { SlidePanelConfig } from '@/Components/UsageSlidePanel/UsageSlidePanel';

const filterConfig = [
  {
    label: "Country",
    name: "country",
    type: "select",
    options: ["India", "USA"]
  },
  {
    label: "Region",
    name: "region",
    type: "select",
    options: ["North", "South"]
  },
  {
    label: "State",
    name: "state",
    type: "select",
    options: ["Delhi", "Punjab"]
  },
  {
    label: "City",
    name: "city",
    type: "select",
    options: ["Dwarka", "Noida"]
  },
  {
    label: "Pincode",
    name: "pincode",
    type: "select",
    options: ["110077", "201301"]
  },
  {
    label: "Search",
    name: "search",
    type: "input",
    placeholder: "Phone or Email"
  }
];

const UsageAnalytics = () => {
    const [active, setActive] = useState<{
        type: string;
        startDate: number | null;
        endDate: number | null;
      }>({
        type: "week",
        startDate: null,
        endDate: null,
      });
    const pickerRef = useRef<HTMLDivElement>(null);
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [filters, setFilters] = useState({
        country: "",
        region: "",
        state: "",
        city: "",
        pincode: "",
        search: ""
      })
    
    const getRange = (type: string) => {
        const startDate = new Date();
        const endDate = new Date();
    
        if (type === "week") {
          startDate.setDate(startDate.getDate() - 7);
        } else if (type === "month") {
          startDate.setMonth(startDate.getMonth() - 1);
        }
        setActive({
          type,
          startDate: startDate.getTime(),
          endDate: endDate.getTime()
        })
        setShowDatePicker(false);
    }

  const handleFilterChange = (event: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
    const { name, value } = event.target;
    setFilters((prevFilters) => ({
      ...prevFilters,
      [name]: value
    }))
  }
    
    const generateFakeData = (active: any, filters: any) => {
        const seed =
        (active.startDate || 0) +
        (active.endDate || 0) +
        Object.values(filters).join("").length;

        let counter = 0;
        const random = (min: number, max: number) => {
          counter++;
          return Math.floor((Math.sin(seed + counter) + 1) / 2 * (max - min) + min);
        };

        return {
          coolMode: random(500, 900),
          heatMode: random(80, 250),
          dryMode: random(60, 200),
          fanOnly: random(60, 200),
          autoMode: random(30, 100),
          coolIntensity: random(30, 70),
          heatFreq: random(40, 80),
          dryFanToggle: random(30, 70),
          temp18_21: random(10, 20),
          temp22_24: random(12, 25),
          temp25_27: random(18, 30),
        };
    }; 

  const data = generateFakeData(active, filters);

  /* ────────────────────────────────
     DATE LABELS (vary by filter)
     ──────────────────────────────── */
  const weekDayLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const dateLabels = active.type === "month"
    ? ["12 May", "13 May", "14 May", "15 May", "16 May", "17 May", "Today"]
    : weekDayLabels;

  /* ────────────────────────────────
     SLIDE CONFIGS
     ──────────────────────────────── */
  const totalModeHours = data.coolMode + data.heatMode + data.dryMode + data.fanOnly + data.autoMode;
  const pct = (v: number) => ((v / totalModeHours) * 100).toFixed(0) + "%";

  const slidesConfig: SlidePanelConfig[] = [
    /* ── SLIDE 1: Mode Usage ── */
    {
      topLeft: {
        type: "doughnut",
        title: "Mode Usage Distribution",
        doughnut: {
          data: [data.coolMode, data.heatMode, data.dryMode, data.fanOnly, data.autoMode],
          labels: ["Cool", "Heat Mode", "Dry Mode", "Fan Only", "Auto Mode"],
          colors: ["#0e639c", "#e8a838", "#6bb87b", "#1d2939", "#e07a5f"],
        },
        centerText: (totalModeHours / 1000).toFixed(1) + "K",
        centerSubText: "TOTAL HOURS",
        legends: [
          { label: "Cool Mode",  value: data.coolMode,  percent: pct(data.coolMode),  color: "#0e639c" },
          { label: "Heat Mode",  value: data.heatMode,  percent: pct(data.heatMode),  color: "#e8a838" },
          { label: "Dry Mode",   value: data.dryMode,   percent: pct(data.dryMode),   color: "#6bb87b" },
          { label: "Fan Only",   value: data.fanOnly,   percent: pct(data.fanOnly),   color: "#1d2939" },
          { label: "Auto Mode",  value: data.autoMode,  percent: pct(data.autoMode),  color: "#e07a5f" },
        ],
      },
      topRight: {
        type: "frequency",
        title: "Frequency of Use",
        items: [
          { label: "Cool Mode Intensity",    value: data.coolIntensity,  color: "#0e639c" },
          { label: "Heat Mode Frequency",    value: data.heatFreq,       color: "#0e639c" },
          { label: "Dry and Fan Toggle",     value: data.dryFanToggle,   color: "#0e639c" },
          { label: "Heat Mode Frequency",    value: data.heatFreq,       color: "#0e639c" },
          { label: "Heat Mode Frequency",    value: data.heatFreq,       color: "#0e639c" },
        ],
      },
      bottom: {
        type: "line",
        title: "Mode Usage Distribution Graph",
        labels: dateLabels,
        datasets: [
          { label: "Cool", data: dateLabels.map((_, i) => data.coolMode / 7 + Math.sin(i * 1.2) * 30), borderColor: "#0e639c", backgroundColor: "rgba(14,99,156,0.08)", fill: true, tension: 0.4, pointRadius: 0 },
          { label: "Heat", data: dateLabels.map((_, i) => data.heatMode / 7 + Math.sin(i * 0.9 + 1) * 20), borderColor: "#e8a838", backgroundColor: "transparent", borderDash: [6, 3], tension: 0.4, pointRadius: 0 },
          { label: "Dry",  data: dateLabels.map((_, i) => data.dryMode / 7 + Math.cos(i * 1.5) * 15), borderColor: "#6bb87b", backgroundColor: "rgba(107,184,123,0.06)", fill: true, tension: 0.4, pointRadius: 0 },
          { label: "Fan",  data: dateLabels.map((_, i) => data.fanOnly / 7 + Math.sin(i * 2) * 18), borderColor: "#1d2939", backgroundColor: "rgba(29,41,57,0.05)", fill: true, tension: 0.4, pointRadius: 0 },
          { label: "Auto", data: dateLabels.map((_, i) => data.autoMode / 7 + Math.cos(i * 1.8 + 2) * 10), borderColor: "#e07a5f", backgroundColor: "transparent", borderDash: [4, 4], tension: 0.4, pointRadius: 0 },
        ],
      },
    },

    /* ── SLIDE 2: Temperature ── */
    {
      topLeft: {
        type: "doughnut",
        title: "Set Temperature Trends",
        doughnut: {
          data: [data.temp22_24, data.temp25_27, data.temp18_21],
          labels: ["22-24°C", "25-27°C", "18-21°C"],
          colors: ["#0e639c", "#1d2939", "#b7daf0"],
        },
        centerText: (data.temp22_24 + data.temp25_27 + data.temp18_21).toString(),
        centerSubText: "TOTAL",
        legends: [
          { label: "22-24°C", value: data.temp22_24, percent: ((data.temp22_24 / (data.temp22_24 + data.temp25_27 + data.temp18_21)) * 100).toFixed(0) + "%", color: "#0e639c" },
          { label: "25-27°C", value: data.temp25_27, percent: ((data.temp25_27 / (data.temp22_24 + data.temp25_27 + data.temp18_21)) * 100).toFixed(0) + "%", color: "#1d2939" },
          { label: "18-21°C", value: data.temp18_21, percent: ((data.temp18_21 / (data.temp22_24 + data.temp25_27 + data.temp18_21)) * 100).toFixed(0) + "%", color: "#b7daf0" },
        ],
      },
      topRight: {
        type: "bar",
        title: "Frequency of Use",
        labels: ["18°", "19°", "20°", "21°", "22°", "23°", "24°"],
        datasets: [
          {
            label: "Frequency",
            data: [
              data.temp18_21 * 0.5,
              data.temp18_21 * 0.8,
              data.temp22_24 * 0.6,
              data.temp22_24 * 1.2,
              data.temp25_27 * 1.1,
              data.temp25_27 * 0.7,
              data.temp22_24 * 0.4,
            ],
            backgroundColor: "#0e639c",
            borderRadius: 4,
          },
        ],
      },
      bottom: {
        type: "line",
        title: "Set Temperature Distribution",
        labels: weekDayLabels,
        datasets: [
          { label: "Max °C", data: weekDayLabels.map((_, i) => 26 + Math.sin(i * 0.8) * 4), borderColor: "#e07a5f", backgroundColor: "rgba(224,122,95,0.1)", fill: true, tension: 0.4, pointRadius: 0 },
          { label: "Avg °C", data: weekDayLabels.map((_, i) => 22 + Math.sin(i * 0.8 + 0.5) * 3), borderColor: "#0e639c", backgroundColor: "transparent", borderDash: [6, 3], tension: 0.4, pointRadius: 0 },
          { label: "Min °C", data: weekDayLabels.map((_, i) => 18 + Math.cos(i * 0.8) * 2), borderColor: "#6bb87b", backgroundColor: "rgba(107,184,123,0.08)", fill: true, tension: 0.4, pointRadius: 0 },
        ],
      },
    },

    /* ── SLIDE 3: Fan Speed ── */
    {
      topLeft: {
        type: "doughnut",
        title: "Fan Speed Distribution",
        doughnut: {
          data: [data.coolIntensity, data.heatFreq, data.dryFanToggle],
          labels: ["Low", "Medium", "High"],
          colors: ["#b7daf0", "#0e639c", "#1d2939"],
        },
        centerText: (data.coolIntensity + data.heatFreq + data.dryFanToggle).toString(),
        centerSubText: "TOTAL",
        legends: [
          { label: "Low",    value: data.coolIntensity, percent: ((data.coolIntensity / (data.coolIntensity + data.heatFreq + data.dryFanToggle)) * 100).toFixed(0) + "%", color: "#b7daf0" },
          { label: "Medium", value: data.heatFreq,      percent: ((data.heatFreq / (data.coolIntensity + data.heatFreq + data.dryFanToggle)) * 100).toFixed(0) + "%",      color: "#0e639c" },
          { label: "High",   value: data.dryFanToggle,  percent: ((data.dryFanToggle / (data.coolIntensity + data.heatFreq + data.dryFanToggle)) * 100).toFixed(0) + "%",  color: "#1d2939" },
        ],
      },
      topRight: {
        type: "frequency",
        title: "Speed Frequency",
        items: [
          { label: "Low Speed Hours",    value: data.coolIntensity, color: "#b7daf0" },
          { label: "Medium Speed Hours", value: data.heatFreq,      color: "#0e639c" },
          { label: "High Speed Hours",   value: data.dryFanToggle,  color: "#1d2939" },
          { label: "Auto Speed Hours",   value: data.autoMode,      color: "#e07a5f" },
        ],
      },
      bottom: {
        type: "line",
        title: "Fan Speed Trend Over Time",
        labels: dateLabels,
        datasets: [
          { label: "Low",    data: dateLabels.map((_, i) => data.coolIntensity / 2 + Math.sin(i * 1.5) * 10), borderColor: "#b7daf0", backgroundColor: "rgba(183,218,240,0.15)", fill: true, tension: 0.4, pointRadius: 0 },
          { label: "Medium", data: dateLabels.map((_, i) => data.heatFreq / 2 + Math.cos(i * 1.2) * 12),      borderColor: "#0e639c", backgroundColor: "rgba(14,99,156,0.08)",   fill: true, tension: 0.4, pointRadius: 0 },
          { label: "High",   data: dateLabels.map((_, i) => data.dryFanToggle / 2 + Math.sin(i * 2 + 1) * 8), borderColor: "#1d2939", backgroundColor: "transparent",             borderDash: [5, 3], tension: 0.4, pointRadius: 0 },
        ],
      },
    },
    // {

    // }
  ];

  return (
    <div className={styles.container}>
        
        {/* Header */}
      <div className={styles.header}>
        <h1 className={styles.pageTitle}>Usage Analytics</h1>

        <div className={styles.headerTabs}>
          <button className={`${styles.tabButton} ${active.type === "week" ? styles.active : ""}`} onClick={() => getRange("week")}>LAST 1 WEEK</button>
          
          <button className={`${styles.tabButton} ${active.type === "month" ? styles.active : ""}`} onClick={() => getRange("month")}>LAST 1 MONTH</button>
          
          <div style={{ position: "relative", display: "inline-block" }}>
            <button className={`${styles.tabButton} ${active.type === "custom" ? styles.active : ""}`} onClick={() => { setActive({ type: "custom", startDate: null, endDate: null }); setShowDatePicker(!showDatePicker) }}>CUSTOM RANGE</button>
            {
              showDatePicker && (
                <div ref={pickerRef} className={styles.customDatePicker}>
                  <DateRangePicker
                    value={active}
                    onChange={(range) =>
                      setActive({
                        type: "custom",
                        ...range
                      })
                    }
                  />
                </div>
              )}
          </div>
        </div>
      </div>

      {/* filter Tabs */}
      <div className={styles.filterContainer}>
        {
          filterConfig.map((filter) => (
            <div className={styles.filterItem} key={filter.name}>
              <label htmlFor={filter.name}>{filter.label.toUpperCase()}</label>

              {filter.type === "select" ? (
                <select id={filter.name} value={filters[filter.name as keyof typeof filters]} name={filter.name} onChange={(event) => handleFilterChange(event)}>
                  {
                    filter.options?.map((option, idx) => (
                      <option key={idx} value={option}>
                        {option}
                      </option>
                    ))
                  }
                </select>
              ) : (
                <input type="text" value={filters[filter.name as keyof typeof filters]} placeholder={filter.placeholder} name={filter.name} onChange={(event) => handleFilterChange(event)} />
              )}

            </div>
          ))
        }
      </div>

      {/* Charts Card Carousel — each slide is a full panel */}
      <Carousal slidesPerView={1}>
        {slidesConfig.map((panel, idx) => (
          <UsageSlidePanel key={idx} panel={panel} />
        ))}
      </Carousal>
    </div>
  )
}

export default UsageAnalytics
