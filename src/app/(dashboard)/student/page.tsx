"use client"
import React, { useEffect, useRef, useState } from 'react'
import styles from "./student.module.css"
import DateRangePicker from '@/Components/DatePicker/DatePicker';
import { PieChart } from '@/Components/PieChart';
import { DoughnutChart } from '@/Components/Doughnut';
import UserActivityChart from '@/Components/UserActivityChart/UserActivityChart';
import globalStyles from "../../globals.css";
import { CloudSync, MonitorSmartphone, Users, UserSearch } from 'lucide-react';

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

const StudentPage = () => {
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
  const [showDatePicker , setShowDatePicker] = useState(false);
  const [filters , setFilters] = useState({
    country : "",
    region : "",
    state : "",
    city : "",
    pincode : "",
    search : ""
  })
  
  const getRange = (type : string) =>{
    const startDate = new Date();
    const endDate = new Date();

    if(type === "week"){
      startDate.setDate(startDate.getDate() - 7);
    }else if(type === "month"){
      startDate.setMonth(startDate.getMonth() - 1);
    }
    setActive({
      type,
      startDate : startDate.getTime(),
      endDate : endDate.getTime()
    })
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
   console.log("inside the getRange function", active );
   
  const handleFilterChange = (event : React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
    const {name , value} = event.target;
    setFilters((prevFilters) => ({
      ...prevFilters,
      [name] : value
    }))
  }
  
  const generateFakeData = (active: any, filters: any) => {
  const seed =
    (active.startDate || 0) +
    (active.endDate || 0) +
    Object.values(filters).join("").length;

  const random = (min: number, max: number) => {
    return Math.floor((Math.sin(seed + Math.random()) + 1) / 2 * (max - min) + min);
  };

  return {
    registered: random(50000, 80000),
    activeUsers: random(10000, 20000),
    androidUsers: random(30000, 50000),
    iosUsers: random(10000, 30000),
    activatedDevices: random(30000, 50000),
    activeDevices: random(5000, 15000),
    onlineDevices: random(500, 1500),
    offlineDevices: random(200, 800)
  };
};


    //  const fetchData = async () =>{
    //     const response = await fetch(`https://jsonplaceholder.typicode.com/posts?startDate=${active.startDate}&endDate=${active.endDate}`);
    //     const data = await response.json();
    //     console.log(data);
    //  }
    //  fetchData();
    const data = generateFakeData(active , filters);
    console.log("generated data", data);
  
 const cardConfig = [
            {
              title: "TOTAL REGISTERED VS. TOTAL ACTIVE USER DISTRIBUTION",
              icon: <Users />,
              val1: data?.registered, label1: "Registered Users",
              val2: data?.activeUsers, label2: "Active Users",
              pieData: { 
                data: [data?.activeUsers, data?.registered - data?.activeUsers], 
                labels: ["Active", "Inactive"] 
              },
              legendActText: "Active", legendActVal: "12.1K",
              legendInactText: "Inactive", legendInactVal: "46.1K",
              source: "App User Information Table Analysis"
            },
            {
              title: "ANDROID VS. IOS USER COUNT DISTRIBUTION",
              icon: <UserSearch />,
              val1: data?.androidUsers, label1: "Android Users",
              val2: data?.iosUsers, label2: "iOS Users",
              pieData: { data: [data?.androidUsers, data?.iosUsers], labels: ["Android", "iOS"] },
              legendActText: "Android", legendActVal: "41.2K",
              legendInactText: "iOS", legendInactVal: "17.0K",
              source: "App Registry Segment Data"
            },
            {
              title: "ACTIVATED VS. ACTIVE DEVICE DISTRIBUTION",
              icon: <MonitorSmartphone />,
              val1: data?.activatedDevices, label1: "Total Activated",
              val2: data?.activeDevices, label2: "Total Active",
              pieData: { data: [data?.activeDevices, data?.activatedDevices - data?.activeDevices], labels: ["Active", "Inactive"] },
              legendActText: "Active", legendActVal: "8.9K",
              legendInactText: "Inactive", legendInactVal: "33.2K",
              source: "Global Device Telemetry Registry"
            },
            {
              title: "OFFLINE VS. ONLINE DEVICE DISTRIBUTION",
              icon: <CloudSync />,
              val1: data?.onlineDevices, label1: "Online Devices",
              val2: data?.offlineDevices, label2: "Offline Devices",
              pieData: { data: [data?.onlineDevices, data?.offlineDevices], labels: ["Online", "Offline"] },
              legendActText: "Online", legendActVal: "912",
              legendInactText: "Offline", legendInactVal: "336",
              source: "Connection Status API"
            }
];

  return (
    <div className={styles.container}>
      {/* Header */}
       <div className={styles.header}>
         <h1 className={styles.pageTitle}>Dashboard</h1>
          
          <div className={styles.headerTabs}>
            <button className={`${styles.tabButton} ${active.type === "week" ? styles.active : ""}`} onClick={()=> getRange("week") }>LAST 1 WEEK</button>
            <button className={`${styles.tabButton} ${active.type === "month" ? styles.active : ""}`} onClick={()=> getRange("month") }>LAST 1 MONTH</button>
            <div style={{ position: "relative", display: "inline-block" }}>
              <button className={`${styles.tabButton} ${active.type === "custom" ? styles.active : ""}`} onClick={()=> { setActive({type : "custom" , startDate : null , endDate : null}); setShowDatePicker(!showDatePicker) } }>CUSTOM RANGE</button>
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
                      filter.options?.map((option,idx)=>(
                        <option key={idx} value={option}>
                          {option}
                        </option>
                      ))
                    }
                  </select>
                ) : (
                  <input type="text" value={filters[filter.name as keyof typeof filters]} placeholder={filter.placeholder} name={filter.name} onChange={(event) => handleFilterChange(event)}/>
                )}

              </div>
            ))
          }
        </div>

        {/* Charts Card Container */}
        <div className={styles.chartsCardContainer}>
          {
           cardConfig.map((card, index) => (
            <UserActivityChart key={index} card={card} idx={index} />
            
          ))}
        </div>

    </div>
  )
}

export default StudentPage;