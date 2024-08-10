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
        onChange={handleChange}
        options={options}
        value={value} // Pass the value prop to set initial date range
      />
    </>
  );
};

export default DateRangeFilter;
