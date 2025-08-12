import { styled } from "@mui/material/styles";
import { useField } from "formik";

const StyledTextarea = styled("textarea")(() => ({
  width: "100%",
  fontSize: "14px",
  padding: "12px",
  borderRadius: "4px",
  border: "1px solid #ccc",
  fontFamily: "inherit",
  resize: "vertical",
  outline: "none",
  height: "100px",

  ":focus": {
    borderColor: "#1976d2",
  },
}));

const StyledError = styled("div")(() => ({
  color: "red",
  fontSize: "13px",
  marginTop: "4px",
}));

const CustomTextArea = ({ label, asterisk = true, rows = 3, ...props }) => {
  const [field, meta] = useField(props);

  return (
    <div>
      <label>
        {label}
        {asterisk && <sup style={{ color: "red" }}>*</sup>}
      </label>
      <StyledTextarea {...field} {...props} minRows={rows} aria-label={label} />
      {meta.touched && meta.error && (
        <StyledError>&#42; {meta.error}</StyledError>
      )}
    </div>
  );
};

export default CustomTextArea;
