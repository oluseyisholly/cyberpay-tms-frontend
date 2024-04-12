import { Icon, MenuItem, styled } from "@mui/material";
import { Field, FormikProvider, useFormik } from "formik";
import * as Yup from "yup";
import React from "react";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import CustomFormInput from "app/components/CustomInput";
import CustomButton from "app/components/Button";
import { StyledModalHeader } from "app/views/styles";
import CustomSelectInput from "app/components/CustomSelectInput";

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
  fullname: Yup.string().required(" required"),
  username: Yup.number("").required(" required"),
  email: Yup.string()
    .email("Invalid email address") // Validates the field to be a proper email
    .required("Email is required"),
  bankname: Yup.string().required("Email is required"),
});

const banks = [
  {
    name: "Zenith",
    code: "059",
  },
  {
    name: "Access",
    code: "050",
  },
  {
    name: "WEMA",
    code: "051",
  },
];

const bankOptions = banks.map((item) => (
  <MenuItem key={item?.code} value={item?.name}>
    {item?.name}
  </MenuItem>
));

const AddBankUser = ({ editable = false }) => {
  const formik = useFormik({
    initialValues: {
      fullname: "",
      username: "",
      email: "",
      bankname: "",
    },
    onSubmit: (values) => {},
    validationSchema,
  });

  return (
    <>
      <StyledModalHeader>
        <PeopleAltIcon />
        <h3>{editable ? "Edit Bank User" : "Add Bank User"}</h3>
      </StyledModalHeader>

      <FormikProvider value={formik}>
        <StyledFormBody>
          <Field
            name="fullname"
            type="text"
            as={CustomFormInput}
            label="Full Name"
          />
          <Field
            name="username"
            type="text"
            as={CustomFormInput}
            label="User Name"
          />
          <Field
            name="email"
            type="text"
            as={CustomFormInput}
            label="Email Address"
          />
          <Field
            name="bankname"
            type="text"
            as={CustomSelectInput}
            label="Bank Name"
            options={bankOptions}
          />
        </StyledFormBody>
        <StyledButtonWrapper>
          <CustomButton color={"primary"} text={"Submit"} />
        </StyledButtonWrapper>
      </FormikProvider>
    </>
  );
};

export default AddBankUser;
