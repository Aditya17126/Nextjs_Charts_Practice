"use client";

import React from "react";
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/themes/material_blue.css";
import styles from "./datepicker.module.css";

type RangeType = {
  type?: string;
  startDate: number | null;
  endDate: number | null;
};

type Props = {
  value: RangeType;
  onChange: (range: RangeType) => void;
};

const DateRangePicker: React.FC<Props> = ({ value, onChange }) => {
  // Construct the array of dates to pass to Flatpickr based on the current state.
  const dateValues: Date[] = [];
  if (value.startDate) dateValues.push(new Date(value.startDate));
  if (value.endDate) dateValues.push(new Date(value.endDate));

  return (
    <div>
      <Flatpickr
        placeholder="Click to Select Date Range"
        className={styles.flatPickr}
        options={{
          mode: "range",
        //   enableTime: true,
          dateFormat: "Y-m-d",
        }}
        value={dateValues}
        onChange={(dates: Date[]) => {
          // Flatpickr passes back an array of selected dates.
          // In range mode, it can have 0, 1, or 2 dates.
          onChange({
            startDate: dates[0] ? dates[0].getTime() : null,
            endDate: dates[1] ? dates[1].getTime() : null,
          });
        }}
      />
    </div>
  );
};

export default DateRangePicker;