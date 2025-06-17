import { DatePicker } from "antd";
import React from "react";
import { styled } from "@mui/material";
const { RangePicker } = DatePicker;

const StyledRangePicker = styled(RangePicker)(({ theme }) => ({
  display: "flex",
  height: "40px",

  "& ": {
    maxWidth: "250px",
    [theme.breakpoints.down("sm")]: { maxWidth: "700px" },
  },

}));

const DateRangeFilter = ({
  placeholder,
  handleChange,
  options,
  label,
  value,
  maxWidth = '280px',
  ...props
}) => {
  const onDateChange = (dates, dateStrings) => {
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
        {...props}
      />
    </>
  );
};

export default DateRangeFilter;
