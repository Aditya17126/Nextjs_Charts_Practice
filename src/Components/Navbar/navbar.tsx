import Image from 'next/image'
import React from 'react'
import styles from "./navbar.module.css"

const Navbar = () => {
  return (
    <div className={styles.mainContainer}>
       <div className={styles.searchContainer}>
         <Image src="/search.png" alt="search-icon" width={20} height={20}/>
         <input type='text' placeholder='search ...'/>
       </div>

       <div className={styles.rightSection}>
        <div className={styles.iconContainer}>
          <Image  src="/message.png" alt="" width={20} height={20}/>
        </div>
        <div className={styles.iconContainer}>
          <Image  src="/announcement.png" alt="" width={20} height={20}/>
          <div className={styles.notificationBadge}>2</div>
        </div>

        <div className={styles.userInfo}>
          <span className={styles.userName}>John Doe</span>
          <span className={styles.userRole}>Admin</span>
        </div>
          <Image src='/avatar.png' alt="" width={36} height={36} className={styles.avatar}/>
       </div>
    </div>
  )
}

export default Navbar