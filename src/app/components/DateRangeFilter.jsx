import { DatePicker } from "antd";
import React from "react";
import { styled } from "@mui/material";
const { RangePicker } = DatePicker;

const StyledRangePicker = styled(RangePicker)(() => ({
  display: "flex",
  height: "40px",
}));

const DateRangeFilter = ({
  placeholder,
  handleChange,
  options,
  label,
  value, // This should be an array of moment objects or null
  maxWidth,
}) => {
  const onDateChange = (dates, dateStrings) => {
    console.log("Selected Dates:", dates); // Logs the moment objects
    console.log("Formatted Dates:", dateStrings); // Logs the formatted date strings
    if (handleChange) {
      handleChange(dates);
    }
  };

  return (
    <>
      {label && <label>{label}</label>}
      <StyledRangePicker
        format="YYYY-MM-DD"
        style={{
          width: "100%",
          maxWidth: maxWidth,
        }}
        placeholder={placeholder}
        onChange={onDateChange} // Use the custom onDateChange handler
        options={options}
        value={value} // Pass the value prop to set initial date range
      />
    </>
  );
};

export default DateRangeFilter;
