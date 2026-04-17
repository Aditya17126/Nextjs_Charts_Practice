import Image from 'next/image'
import React from 'react'
import styles from "./navbar.module.css";

const Navbar = () => {
  return (
    <div className={styles.navbar}>
      <Image src="/logo.png" alt="logo" width={150} height={50} className={styles.logo} />
    </div>
  )
}

export default Navbar