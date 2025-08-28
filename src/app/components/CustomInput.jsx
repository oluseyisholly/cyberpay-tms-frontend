import { styled, TextField } from "@mui/material";
import { FieldHookConfig, useField } from "formik";
import { InputHTMLAttributes, ReactElement } from "react";

const StyledMenu = styled("menu")(() => ({
  paddingInlineStart: "0px",
  color: "red",
  marginBlock: "1px",
  fontSize: "13px",
}));

const InputWrapper = styled("div")(() => ({
  "& .MuiFormControl-root": {
    width: "100%",
  },
  "& .Mui-disabled": {
    cursor: "not-allowed",
    backgroundColor: "#f5f5f5",
  },

  "& label": {
    fontSize: "14px",
    marginBlock: "4px",
  },

  "& .MuiInputBase-input": {
    height: "10px",
  },
}));

const CustomFormInput = (props) => {
  const {
    options,
    select = false,
    handleChangePassword,
    label,
    asterisk = true,
    labelColor,
    type,
    className,
    width,
    text,
    ...rest
  } = props;
  const [field, meta] = useField(props);
  return (
    <section>
      <InputWrapper sx={{ maxWidth: "500px" }}>
        {asterisk ? (
          <>
            <label>
              {label}
              <sup className="star">*</sup>
            </label>
          </>
        ) : (
          label
        )}

        <TextField
          text={text}
          select={select}
          color={labelColor}
          type={type}
          width={width}
          // id="custom-css-outlined-input"
          variant="outlined"
          {...field}
          {...rest}
        >
          {options}
        </TextField>
      </InputWrapper>

      {meta.touched && meta.error ? (
        <StyledMenu>
          <span>&#42;</span>
          {meta.error}
        </StyledMenu>
      ) : null}
    </section>
  );
};

export default CustomFormInput;
