import React from "react";
import styles from "./usageSlidePanel.module.css";
import UsageAnalyticsChartCard from "../UsageAnalyticsChartCard/UsageAnalyticsChartCard";
import type { CardConfig } from "../UsageAnalyticsChartCard/UsageAnalyticsChartCard";

export interface SlidePanelConfig {
  topLeft: CardConfig;
  topRight: CardConfig;
  bottom: CardConfig;
}

interface Props {
  panel: SlidePanelConfig;
}

const UsageSlidePanel: React.FC<Props> = ({ panel }) => {
  return (
    <div className={styles.panel}>
      <div className={styles.topRow}>
        <div className={styles.topCard}>
          <UsageAnalyticsChartCard card={panel.topLeft} />
        </div>
        <div className={styles.topCard}>
          <UsageAnalyticsChartCard card={panel.topRight} />
        </div>
      </div>
      <div className={styles.bottomRow}>
        <UsageAnalyticsChartCard card={panel.bottom} />
      </div>
    </div>
  );
};

export default UsageSlidePanel;
