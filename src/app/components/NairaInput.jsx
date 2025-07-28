import { styled, TextField } from "@mui/material";
import { useField } from "formik";
import { NumericFormat } from "react-number-format";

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
  "& .MuiInputLabel-root.Mui-disabled": {},
  "& label": {
    fontSize: "14px",
    marginBlock: "4px",
  },
  "& .MuiInputBase-input": {
    height: "10px",
  },
}));

const NairaInput = (props) => {
  const { asterisk = true, label, labelColor, text, ...rest } = props;

  const [field, meta, helpers] = useField(props);

  return (
    <section>
      <InputWrapper sx={{ maxWidth: "500px" }}>
        {asterisk ? (
          <label>
            {label}
            <sup className="star">*</sup>
          </label>
        ) : (
          label && <label>{label}</label>
        )}

        <NumericFormat
          customInput={TextField}
          fullWidth
          color={labelColor}
          value={field.value}
          thousandSeparator
          prefix="₦"
          type="tel"
          inputmode="numeric"
          pattern="[0-9]*"
          autocomplete="one-time-code"
          decimalScale={2}
          allowNegative={false}
          onValueChange={(values) => {
            helpers.setValue(values.floatValue || "");
          }}
          onBlur={() => helpers.setTouched(true)}
          text={text}
          {...rest}
        />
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

export default NairaInput;
