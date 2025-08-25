import { styled, Radio, RadioGroup, FormControlLabel } from "@mui/material";
import { FieldHookConfig, useField } from "formik";

const FormLabel = styled("label")(() => ({
  fontSize: "14px",
  marginBlock: "4px",
}));

const StyledMenu = styled("menu")(() => ({
  paddingInlineStart: "0px",
  color: "red",
  marginBlock: "1px",
  fontSize: "13px",
}));

const LabelWrapper = styled("div")(() => ({
  display: "flex",

  //   "& .MuiFormGroup-root": {
  //     fontSize: "14px",
  //     marginBlock: "4px",
  //   },
}));

const RadioInput = (props) => {
  const { label, ...rest } = props;
  const [field, meta] = useField(props);

  return (
    <section>
      <RadioGroup
        // value={value}
        // onChange={(e) => setValue(e.target.value === "true")}
        {...field}
        {...rest} 
        disabled 
      >
        <FormLabel>{label}</FormLabel>
        <LabelWrapper>
          <FormControlLabel value={true} control={<Radio />} disabled={props.disabled} label="Yes" />
          <FormControlLabel value={false} control={<Radio />} disabled={props.disabled} label="No" />
        </LabelWrapper>
      </RadioGroup>
      {meta.touched && meta.error ? (
        <StyledMenu>
          <span>&#42;</span>
          {meta.error}
        </StyledMenu>
      ) : null}
    </section>
  );
};

export default RadioInput;
