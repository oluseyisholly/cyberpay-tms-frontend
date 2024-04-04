import { Icon, styled } from "@mui/material";
import { Field, FormikProvider, useFormik } from "formik";
import * as Yup from "yup";
import React from "react";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import CustomFormInput from "app/components/CustomInput";
import CustomButton from "app/components/Button";

const StyledModalHeader = styled("div")(() => ({
  display: "flex",
  alignItems: "center",
  gap: "10px",
  "& h3": {
    fontSize: "25px",
    fontWeight: "700",
  },
  "& svg": {
    fontSize: "37px",
  },
}));

const StyledFormBody = styled("div")(() => ({
  display: "grid",
  gap: "10px",
  marginBlock: "30px",
}));

const StyledButtonWrapper = styled("div")(() => ({
  display: "flex",
  justifyContent: "end",
  marginBlock: "30px",
}));

const validationSchema = Yup.object().shape({
  name: Yup.string().required(" required"),
  code: Yup.number('').typeError('must be a number')
    .required()
    .integer()
    .min(100, "Number must be three digits")
    .max(999, "Number must be three digits")
    .test("is-three-digits", "Number must be three digits", (value) => {
      return value.toString().length === 3;
    }),
  remarks: Yup.string().required("required"),
});

const AddBank = ({ editable = false }) => {
  const formik = useFormik({
    initialValues: {
      name: "",
      code: "",
      remarks: "",
    },
    onSubmit: (values) => {},
    validationSchema,
  });

  return (
    <>
      <StyledModalHeader>
        <AccountBalanceIcon />
        <h3>{editable ? "Edit Bank" : "Add Bank"}</h3>
      </StyledModalHeader>

      <FormikProvider value={formik}>
        <StyledFormBody>
          <Field
            name="name"
            type="text"
            as={CustomFormInput}
            label="Bank Name"
          />
          <Field name="code" type="text" as={CustomFormInput} label="Code" />
          <Field
            name="remarks"
            type="text"
            as={CustomFormInput}
            label="remarks"
          />
        </StyledFormBody>
        <StyledButtonWrapper>
          <CustomButton color={"primary"} text={"Submit"} />
        </StyledButtonWrapper>
      </FormikProvider>
    </>
  );
};

export default AddBank;
