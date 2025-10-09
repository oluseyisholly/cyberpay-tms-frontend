import { Autocomplete, TextField, Select, styled } from "@mui/material";
import { useField } from "formik";

const StyledMenu = styled("menu")(() => ({
  paddingInlineStart: "0px",
  color: "red",
  marginBlock: "1px",
  fontSize: "13px",
}));

const StyledSelect = styled(Select)(() => ({
  "& .Mui-disabled": {
    cursor: "not-allowed",
    backgroundColor: "#f5f5f5",
  },
}));

const InputWrapper = styled("div")(() => ({
  display: "flex",
  flexDirection: "column",
  "& .MuiFormControl-root": {
    width: "100%",
  },
  "& label": {
    marginBlock: "1px",
  },
  "& .MuiInputBase-input": {
    height: "5px",
    padding: "10.44px 14px",
  },

  "& .MuiAutocomplete-inputRoot": {
    height: "5px",
    padding: "22px 14px !important",
  },
}));

const CustomSelectInput = (props) => {
  const {
    options = [],
    placeholder,
    label,
    asterisk = true,
    labelColor,
    type,
    width,
    searchable = false, // ✅ NEW PROP
    onChange,
    ...rest
  } = props;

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
          label
        )}

        {searchable ? (
          // ✅ Searchable Mode (Autocomplete)
          <Autocomplete
            options={options}
            getOptionLabel={(option) =>
              typeof option === "string" ? option : option.label || ""
            }
            value={options.find((opt) => opt.value === field.value) || null}
            onChange={(_, newValue) => {
              const selectedValue = newValue?.value || "";
              helpers.setValue(selectedValue);
              if (typeof onChange === "function") onChange(selectedValue);
            }}
            renderInput={(params) => (
              <TextField
                {...params}
                placeholder={placeholder}
                variant="outlined"
                sx={{ width }}
              />
            )}
          />
        ) : (
          // ✅ Default Mode (Select)
          <StyledSelect
            color={labelColor}
            type={type}
            width={width}
            variant="outlined"
            {...field}
            {...rest}
          >
            {options}
          </StyledSelect>
        )}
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
