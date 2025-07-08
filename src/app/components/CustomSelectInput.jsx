import { Select, styled, TextField } from "@mui/material";
import { FieldHookConfig, useField } from "formik";
import { InputHTMLAttributes, ReactElement } from "react";

const StyledMenu = styled("menu")(() => ({
  paddingInlineStart: "0px",
  color: "red",
  marginBlock: "1px",
  fontSize: "13px",
}));

const StyledSelect = styled(Select)(({}) => ({
  "& .Mui-disabled": {
    cursor: "not-allowed",
  },
}));

const InputWrapper = styled("div")(() => ({
  display: "flex",
  flexDirection: "column",
  "& .MuiFormControl-root": {
    width: "100%",
  },
  "& .MuiInputLabel-root.Mui-disabled": {},

  "& label": {
    marginBlock: "1px",
  },

  "& .MuiInputBase-input": {
    height: "5px",
    padding: "10.44px 14px",
  },
}));

const CustomSelectInput = (props) => {
  const {
    options,
    select = "false",
    handleChangePassword,
    placeholder,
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

        <StyledSelect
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
        </StyledSelect>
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

export default CustomSelectInput;
