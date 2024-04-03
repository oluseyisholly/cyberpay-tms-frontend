import { DatePicker } from "antd";
import React from "react";
import { styled } from "@mui/material";
import { maxWidth } from "@mui/system";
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
  value,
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
        value={value}
      />
    </>
  );
};

export default DateRangeFilter;
