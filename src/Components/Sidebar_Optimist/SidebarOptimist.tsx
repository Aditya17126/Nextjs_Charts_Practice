  "use client"
  import React, { useState, useEffect, useCallback } from 'react'
  import styles from "./sidebar-optimist.module.css";
  import Link from 'next/link';
  import {
    LayoutDashboard,
    Users,
    ChevronRight,
    ChevronLeft,
    Menu,
    X,
    ChartColumnIncreasing
  } from "lucide-react";
  import { usePathname } from 'next/navigation';

  const sidebarItems = [
    {
      title: "MENU",
      items: [
        { icon: <LayoutDashboard />, label: "Dashboard", href: "/dashboard" },

        { icon: <Users />, label: "Users Management", href: "/users-management" },

        { icon: <ChartColumnIncreasing />, label: "Usage Analytics", href: "/usage-analytics" }, 

        // { icon: <Cpu />, label: "Devices", href: "/devices" },

        // { icon: <Server />, label: "Device Servers", href: "/device-servers" },

        // { icon: <HardDrive />, label: "Storage", href: "/storage" },

        // { icon: <Wifi />, label: "Network", href: "/network" },

        // { icon: <Activity />, label: "Live Activity", href: "/activity" },

        // { icon: <BarChart3 />, label: "Analytics", href: "/analytics" },

        // { icon: <Database />, label: "Database", href: "/database" },

        // { icon: <FileText />, label: "Reports", href: "/reports" },

        // { icon: <Bell />, label: "Notifications", href: "/notifications" },

        // { icon: <MapPin />, label: "Locations", href: "/locations" },

        // { icon: <ShieldCheck />, label: "Security", href: "/security" },

        // { icon: <Settings />, label: "Settings", href: "/settings" },
      ],
    },
  ];


  const SidebarOptimist = () => {
      const [collapsed , setCollapsed] = useState(true);
      const [mobileOpen, setMobileOpen] = useState(false);
      const [currentPage , setCurrentPage] = useState("");

      // Close mobile drawer when resizing to desktop
      useEffect(() => {
        const handleResize = () => {
          if (window.innerWidth >= 768) {
            setMobileOpen(false);
          }
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
      }, []);

      // Prevent body scroll when mobile drawer is open
      useEffect(() => {
        if (mobileOpen) {
          document.body.style.overflow = 'hidden';
        } else {
          document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
      }, [mobileOpen]);

      const closeMobileDrawer = useCallback(() => {
        setMobileOpen(false);

      }, []);
      
      const pathName = usePathname();
    return (
      <>
        {/* Hamburger button — visible only on mobile */}
      { !mobileOpen && <button
          className={styles.hamburgerBtn}
          onClick={() => setMobileOpen(true)}
          aria-label="Open sidebar menu"
          id="sidebar-hamburger-btn"
        >
          <Menu size={24} />
        </button>
        }

        {/* Overlay — visible only when mobile drawer is open */}
        {
          mobileOpen && (
            <div
              className={`${styles.overlay} ${mobileOpen ? styles.overlayVisible : ""}`}
              onClick={closeMobileDrawer}
              aria-hidden="true"
            />
          )
        }

        {/* Sidebar */}
        <div
          className={`
            ${styles.sidebar}
            ${collapsed ? styles.collapsed : ""}
            ${mobileOpen ? styles.mobileOpen : ""}
          `}
        >
          {/* Close button for mobile drawer */}
          <button
            className={styles.drawerCloseBtn}
            onClick={closeMobileDrawer}
            aria-label="Close sidebar menu"
            id="sidebar-close-btn"
          >
            <X size={22} />
          </button>

          <div className={styles.sidebarHeader}>
            <div className={styles.profileContents}>
              <p className={styles.profileName}>ADITYA GUPTA</p>
              <p className={styles.profileRole}>ADMINISTRATOR</p>
            </div>
          </div>

          <div className={styles.sidebarContent}>   
            {
              sidebarItems.map((section , idx)=> (
                  <ul key={idx}>
                      {/* <p>{section.title}</p> */}
                      {
                          section.items.map((page ,idx)=>(
                              <li key={idx}>
                                <Link
                                  href={page.href}
                                  key={idx}
                                  className={`${styles.sidebarContentItem} ${pathName === page.href ? styles.active :""}`}
                                  onClick={closeMobileDrawer}
                                >
                                  <span className={`${styles.sidebarContentIcon} ${pathName === page.href ? styles.active :""}`}>{page.icon}</span>
                                  <span className={`${styles.sidebarContentText} ${pathName === page.href ? styles.active :""}`}>{page.label}</span>
                                </Link>
                              </li>
                          ))
                      }
                  </ul>
              ))
            }
          </div>

          <div className={styles.sidebarFooter} onClick={() => setCollapsed(!collapsed)}>
            <span className={styles.footerIcon}>{collapsed ?  <ChevronRight /> : <ChevronLeft />}</span>
            {/* <span className={styles.footerText}>{collapsed ?  "Maximize" : "Minimize"}</span> */}
          </div>
        
        </div>
      </>
    )
  }

  export default SidebarOptimist
