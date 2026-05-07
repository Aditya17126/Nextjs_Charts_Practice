import React from 'react'
import styles from "./useractivitychart.module.css";
import { DoughnutChart } from '../Doughnut';

interface ErrorItem {
  label: string;
  value: number;
  percent: number;
  color: string;
}

interface CardProps {
  title: string;
  icon: React.ReactNode;
  type: string;
  val1?: number;
  val2?: number;
  label1?: string;
  label2?: string;
  pieData: any;
  centerText?: string;
  centerSubText?: string;
  colors?: string[];
  errorItems?: ErrorItem[];
  totalErrors?: number;
  source?: string;
  [key: string]: any;
}

const UserActivityChart = ({card, idx, ...rest}: {card: CardProps; idx: number; [key: string]: any}) => {
     console.log("card" , card);
  
    /* ─── Error Log layout ─── */
    if (card.type === "errorLog") {
      return (
        <div className={styles.cardMainContainer} {...rest}>

          <div className={styles.cardHeader}>
            <div className={styles.cardHeaderIcon}>{card.icon}</div>
            <h2 className={styles.cardTitle}>{card.title}</h2>
          </div>

          <div className={styles.errorLogBody}>
            <div className={styles.errorLogChart}>
              <DoughnutChart
                data={card.pieData.data}
                labels={card.pieData.labels}
                colors={card.colors}
              />
              {card.totalErrors != null && (
                <div className={styles.chartCenterText}>
                  <span className={styles.centerValue}>
                    {card.totalErrors.toLocaleString()}
                  </span>
                  <span className={styles.centerLabel}>TOTAL LOGS</span>
                </div>
              )}
            </div>

            <div className={styles.errorLogGrid}>
              {card.errorItems?.map((item, i) => (
                <div className={styles.errorLogItem} key={i} style={{borderLeft : `3px solid ${item.color}`}} >
                  <span className={styles.errorLogDot} style={{ backgroundColor: item.color }} />
                  <span className={styles.errorLogLabel}>{item.label}</span>
                  <div className={styles.errorLogValues}>
                    <span className={styles.errorLogPercent}>{item.percent}%</span>
                    <span className={styles.errorLogCount}>
                      {item.value.toLocaleString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      );
    }
    else if(card.type === "firmware"){
      return (
        <div className={styles.cardMainContainer}>
            <div className={styles.cardHeader}>
                <div className={styles.cardHeaderIcon}>{card.icon}</div>
                <h2 className={styles.cardTitle}>{card.title}</h2>
            </div>
            <div className={styles.errorLogBody}>
               <div className={styles.errorLogChart}>
                  <DoughnutChart data={card.pieData.data} labels={card.pieData.labels} colors={card.colors} />
                  {
                    card.totalFirmware != null && (
                      <div className={styles.chartCenterText}>
                        <span className={styles.centerValue}>
                          {card.totalFirmware.toLocaleString()}
                        </span>
                        <span className={styles.centerLabel}>TOTAL LOGS</span>
                      </div>  
                  )}
               </div>
               <div className={styles.errorLogGrid}>
                 {
                   card.firmwareItems?.map((item , i) => (
                     <div className={styles.errorLogItem} key={i} style={{borderLeft : `3px solid ${item.color}`}}>
                        <span className={styles.errorLogDot} style={{backgroundColor: item.color}}></span>
                        <span className={styles.errorLogLabel}>{item.label}</span>
                        <div className={styles.errorLogValues}>
                          <span className={styles.errorLogPercent}>{item.percent}%</span>
                          <span className={styles.errorLogCount}>{item.value.toLocaleString()}</span>
                        </div>
                     </div>
                   ))
                 }
               </div>
            </div>
        </div>
      )
    }
    /* ─── Default half-card layout ─── */
    return (
       <div className={styles.cardMainContainer} {...rest}>
           <div className={styles.cardHeader}>
             <div className={styles.cardHeaderIcon}>{card.icon}</div>
             <h2 className={styles.cardTitle}>{card.title}</h2>
           </div>
           <div className={styles.cardBody}>
            {
              card.val1 != null && card.val2 != null && (
                <div className={styles.cardStats}>

                  <div className={styles.cardStatsItem}>
                    <h2 className={styles.cardStatsVal1}>{card.val1}</h2>
                    <p>{card.label1}</p>
                  </div>

                  <div className={styles.cardStatsSeparator}></div>

                  <div className={styles.cardStatsItem}>
                    <h2 className={styles.cardStatsVal2}>{card.val2}</h2>
                    <p>{card.label2}</p>
                  </div>
               
               </div>
              )
            }
             <div className={styles.cardChart}>
                 <DoughnutChart data={card.pieData.data} labels={card.pieData.labels} colors={card.colors}/>
                 {card.centerText && (
                   <div className={styles.chartCenterText}>
                     <span className={styles.centerValue}>{card.centerText}</span>
                     {card.centerSubText && <span className={styles.centerLabel}>{card.centerSubText}</span>}
                   </div>
                 )}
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