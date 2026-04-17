import React from 'react'
import styles from "./useractivitychart.module.css";
import { DoughnutChart } from '../Doughnut';

const UserActivityChart = ({card , idx}) => {
    return (
       <div className={styles.cardMainContainer}>
           <div className={styles.cardHeader}>
             <div className={styles.cardHeaderIcon}>{card.icon}</div>
             <h2 className={styles.cardTitle}>{card.title}</h2>
           </div>
           <div className={styles.cardBody}>
             <div className={styles.cardStats}>
               <div className={styles.cardStatsItem}>
                <h2 className={styles.cardStatsVal1}>{card.val1}</h2>
                <p>{card.label1}</p>
               </div>
               <div className={styles.cardStatsItem}>
                <h2 className={styles.cardStatsVal2}>{card.val2}</h2>
                <p>{card.label2}</p>
               </div>
             </div>
             <div className={styles.cardChart}>
                <DoughnutChart data={card.pieData.data} labels={card.pieData.labels} />
             </div>
             <div className={styles.cardLegend}>
                <div className={styles.cardLegendItem}>
                    <h4>{card.pieData.labels[0]}</h4>
                    <p>{(card.pieData.data[0]/1000).toFixed(1) + "k"}</p>                    
                </div>
                <div className={styles.cardLegendItem}>
                    <h4>{card.pieData.labels[1]}</h4>
                    <p>{(card.pieData.data[1]/1000).toFixed(1) + "k"}</p>                    
                </div>
             </div>
           </div>
       </div>
  )
}

export default UserActivityChart