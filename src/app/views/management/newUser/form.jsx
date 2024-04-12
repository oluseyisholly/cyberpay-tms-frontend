import { Icon, styled } from "@mui/material";
import { Field, FormikProvider, useFormik } from "formik";
import * as Yup from "yup";
import React from "react";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import CustomFormInput from "app/components/CustomInput";
import CustomButton from "app/components/Button";
import { StyledModalHeader } from "app/views/styles";



const StyledFormBody = styled("div")(() => ({
  display: "grid",
  gap: "10px",
  marginBlock: "30px",
}));

const StyledButtonWrapper = styled("div")(() => ({
  display: "flex",
  justifyContent: "start",
  marginBlock: "30px",
}));

const validationSchema = Yup.object().shape({
  fullName: Yup.string().required(" required"),
  email: Yup.string().required("required"),
  userName: Yup.string().required("required"),
  phoneNumber: Yup.string().required("required"),
  role: Yup.string().required("required"),
});

const Form = ({ editable = false }) => {
  const formik = useFormik({
    initialValues: {
      fullName: "",
      email: "",
      userName: "",
      phoneNumber: "",
      role: "",
    },
    onSubmit: (values) => {},
    validationSchema,
  });


  


  return (
    <>
      {/* <StyledModalHeader>
        <AccountBalanceIcon />
        <h3>{editable ? "Edit Bank" : "Add User"}</h3>
      </StyledModalHeader> */}

      <FormikProvider value={formik}>
        <StyledFormBody>
          <Field
            name="fullname"
            type="text"
            as={CustomFormInput}
            label="Full Name"
          />
          <Field name="email" type="text" as={CustomFormInput} label="Email" />
          <Field
            name="userName"
            type="text"
            as={CustomFormInput}
            label="User Name"
          />
          <Field
            name="phoneNumber"
            type="text"
            as={CustomFormInput}
            label="Phone Number"
          />
          <Field
            name="role"
            type="text"
            as={CustomFormInput}
            label="Role"
          />
        </StyledFormBody>
        <StyledButtonWrapper>
          <CustomButton color={"primary"} text={"Submit"} />
        </StyledButtonWrapper>
      </FormikProvider>
    </>
  );
};

export default Form;
