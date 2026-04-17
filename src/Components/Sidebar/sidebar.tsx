import Image from "next/image";
import Link from "next/link";
import React from "react";
import styles from "./sidebar.module.css";

const sidebarItems = [
  {
    title: "MENU",
    items: [
      { icon: "/home.png", label: "Home", href: "/" },
      { icon: "/teacher.png", label: "Teachers", href: "/teachers" },
      { icon: "/student.png", label: "Student", href: "/students" },
      { icon: "/parent.png", label: "Parents", href: "/parents" },
      { icon: "/class.png", label: "Classes", href: "/classes" },
      { icon: "/lesson.png", label: "Lessons", href: "/lessons" },
      { icon: "/exam.png", label: "Exams", href: "/exams" },
      { icon: "/assignment.png", label: "Assignments", href: "/assignments" },
      { icon: "/attendance.png", label: "Attendance", href: "/attendance" },
      { icon: "/message.png", label: "Messages", href: "/messages" },
      {
        icon: "/announcement.png",
        label: "Announcements",
        href: "/announcements",
      },
    ],
  },
  {
    title: "OTHER",
    items: [
      { icon: "/setting.png", label: "Settings", href: "/settinsgs" },
      { icon: "/profile.png", label: "Profile", href: "/profile" },
      { icon: "/logout.png", label: "Logout", href: "/logout" },
    ],
  },
];

const Sidebar = () => {
  return (
    <>
      {/* Logo */}
      <Link href="/" className={styles.logo}>
        <Image src="/logo.png" alt="logo" width={32} height={32} />
        <span className={styles.logoText}>Admin Dashboard</span>
      </Link>

      {/* Sidebar Items */}
      <div className={styles.container}>
        {
          sidebarItems.map((heading) => (
            <div className={styles.section} key={heading.title}>
              <span className={styles.heading}>{heading.title}</span>

              {heading.items.map((item) => (
                <Link
                  href={item.href}
                  key={item.label}
                  className={styles.linkItem}
                >
                  <Image
                    src={item.icon}
                    alt={item.label}
                    width={20}
                    height={20}
                  />
                  <span className={styles.linkText}>{item.label}</span>
                </Link>
              ))}
            </div>
          ))
        }
      </div>
    </>
  );
};

export default Sidebar;
