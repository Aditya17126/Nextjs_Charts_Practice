import React from 'react'
import styles from "./footer.module.css";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <hr className={styles.footerHr} />
      <p>Copyright © BlueStar 2026. All Rights Reserved</p>
    </footer>
  )
}

export default Footer