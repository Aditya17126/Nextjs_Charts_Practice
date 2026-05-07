"use client"
import React, { useRef, useState } from 'react'
import styles from "./dashboard.module.css"
import DateRangePicker from '@/Components/DatePicker/DatePicker';
import UserActivityChart from '@/Components/UserActivityChart/UserActivityChart';
import { CloudSync, History, MonitorSmartphone, TriangleAlert, User, Users, UserSearch } from 'lucide-react';
import Carousal from '@/Components/Carousal/Carousal';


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

const DashboardPage = () => {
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

  // useEffect(()=>{
  //   const handleClickOutside = (event : MouseEvent) =>{
  //       if(pickerRef.current && !pickerRef.current.contains(event.target as Node)){
  //         setActive((prev)=> ({
  //           ...prev,
  //           type : "week"
  //         }))
  //       }
  //   }
  //   document.addEventListener("mousedown" , handleClickOutside);
  //   return () => document.removeEventListener("mousedown" , handleClickOutside);

  // } ,[])
  console.log("inside the getRange function", active);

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
      registered: random(50000, 80000),
      activeUsers: random(10000, 20000),
      androidUsers: random(30000, 50000),
      iosUsers: random(10000, 30000),
      activatedDevices: random(30000, 50000),
      activeDevices: random(5000, 15000),
      onlineDevices: random(500, 1500),
      offlineDevices: random(200, 800),
      errorLogs: {
        U9: random(1500, 4000),
        E3: random(800, 2000),
        U1: random(400, 1200),
        E1: random(1000, 3000),
        U2: random(300, 1000),
        otherErrors: random(100, 600),
      },
      firmwareVersions :{ 
        "v2.2.1" : random(500, 10000),
        "v2.0.0" : random(500, 10000),
        "v2.1.0" : random(500, 10000),
        otherFirmware : random(500, 10000)
      }
    };
  };


  //  const fetchData = async () =>{
  //     const response = await fetch(`https://jsonplaceholder.typicode.com/posts?startDate=${active.startDate}&endDate=${active.endDate}`);
  //     const data = await response.json();
  //     console.log(data);
  //  }
  //  fetchData();
  const data = generateFakeData(active, filters);
  console.log("generated data", data);

  const errorLogColors = ["#1a3a52", "#1a5276", "#2980b9", "#5dade2", "#85c1e9", "#c8dce8"];
  const errorEntries = [
    { label: "U9", value: data.errorLogs.U9 },
    { label: "E3", value: data.errorLogs.E3 },
    { label: "U1", value: data.errorLogs.U1 },
    { label: "E1", value: data.errorLogs.E1 },
    { label: "U2", value: data.errorLogs.U2 },
    { label: "Other Errors", value: data.errorLogs.otherErrors },
  ];
  const totalErrors = errorEntries.reduce((sum, e) => sum + e.value, 0);
  const errorItems = errorEntries.map((e, i) => ({
    ...e,
    percent: Math.round((e.value / totalErrors) * 100),
    color: errorLogColors[i],
  }));
 
  const firmwareColors = ["#0d62a3" , "#324154" , "#64748b" , "#cbd4e2"];
  const firmwareEntries = [
    { label: "v2.2.1" , value : data.firmwareVersions["v2.2.1"]},
    { label: "v2.0.0" , value : data.firmwareVersions["v2.0.0"]},
    { label: "v2.1.0" , value : data.firmwareVersions["v2.1.0"]},
    { label: "Other Firmware" , value : data.firmwareVersions["otherFirmware"]},
  ];

  const totalFirmware = firmwareEntries.reduce((sum , firm) => sum + firm.value , 0);
  const firmwareItems = firmwareEntries.map((firm , i) => ({
      ...firm,
      percent: Math.round((firm.value / totalFirmware) * 100),
      color: firmwareColors[i],
  }))
  const cardConfig = [
    {
      title: "TOTAL REGISTERED VS. TOTAL ACTIVE USER DISTRIBUTION",
      icon: <Users />,
      val1: data?.registered, label1: "Registered Users",
      val2: data?.activeUsers, label2: "Active Users",
      type: "half",
      pieData: {
        data: [data?.activeUsers, data?.registered - data?.activeUsers],
        labels: ["Active", "Inactive"]
      },
      centerText: Math.round((data?.activeUsers / data?.registered) * 100) + "%",
      centerSubText: "ACTIVE",
      legendActText: "Active", legendActVal: "12.1K",
      legendInactText: "Inactive", legendInactVal: "46.1K",
      source: "App User Information Table Analysis"
    },
    {
      title: "ANDROID VS. IOS USER COUNT DISTRIBUTION",
      icon: <UserSearch />,
      val1: data?.androidUsers, label1: "Android Users",
      val2: data?.iosUsers, label2: "iOS Users",
      type: "half",
      pieData: { data: [data?.androidUsers, data?.iosUsers], labels: ["Android", "iOS"] },
      centerText: ((data?.androidUsers / (data?.androidUsers + data?.iosUsers)) * 100).toFixed(1) + "%",
      centerSubText: "ANDROID",
      legendActText: "Android", legendActVal: "41.2K",
      legendInactText: "iOS", legendInactVal: "17.0K",
      source: "App Registry Segment Data"
    },
    {
      title: "ACTIVATED VS. ACTIVE DEVICE DISTRIBUTION",
      icon: <MonitorSmartphone />,
      val1: data?.activatedDevices, label1: "Total Activated",
      val2: data?.activeDevices, label2: "Total Active",
       type: "half",
      pieData: { data: [data?.activeDevices, data?.activatedDevices - data?.activeDevices], labels: ["Active", "Inactive"] },
      centerText: ((data?.activeDevices / data?.activatedDevices) * 100).toFixed(1) + "%",
      centerSubText: "ACTIVE",
      legendActText: "Active", legendActVal: "8.9K",
      legendInactText: "Inactive", legendInactVal: "33.2K",
      source: "Global Device Telemetry Registry"
    },
    {
      title: "OFFLINE VS. ONLINE DEVICE DISTRIBUTION",
      icon: <CloudSync />,
      val1: data?.onlineDevices, label1: "Online Devices",
      val2: data?.offlineDevices, label2: "Offline Devices",
       type: "half",
      pieData: { data: [data?.onlineDevices, data?.offlineDevices], labels: ["Online", "Offline"] },
      centerText: Math.round((data?.onlineDevices / (data?.onlineDevices + data?.offlineDevices)) * 100) + "%",
      centerSubText: "ONLINE",
      legendActText: "Online", legendActVal: "912",
      legendInactText: "Offline", legendInactVal: "336",
      source: "Connection Status API"
    },
    {
      title: "Top 5 Error Log Distribution – Active Devices",
      icon: <TriangleAlert />,
      type: "errorLog",
      pieData: {
        data: errorEntries.map((e) => e.value),
        labels: errorEntries.map((e) => e.label),
      },
      colors: errorLogColors,
      errorItems,
      totalErrors,
      source: "Device Error Telemetry"
    },
    {
      title: "Top 3 Firmware Version Distribution - Active Users",
      icon: <History />,
      type: "firmware",
      pieData: {
        data: firmwareEntries.map((e) => e.value),
        labels: firmwareEntries.map((e) => e.label),
      },
      colors: firmwareColors,
      firmwareItems,
      totalFirmware,
      source: "Device Error Telemetry"
    },
  ];

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <h1 className={styles.pageTitle}>Dashboard</h1>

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

      {/* Charts Card Carousel */}
      <Carousal>
        { 
          cardConfig.map((card, idx) => (
                <UserActivityChart
                  key={idx}
                  card={card}
                  idx={idx}
                  data-full-slide={card.type === "errorLog"}
                />
            ))
          }
      </Carousal> 
    </div>
  )
}

export default DashboardPage;