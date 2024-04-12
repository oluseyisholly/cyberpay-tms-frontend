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
});

const Form = ({ editable = false }) => {
  const formik = useFormik({
    initialValues: {
      oldPassword: "",
      newPassword: "",
      confirmNewPassword: ""
    },
    onSubmit: (values) => {},
    validationSchema,
  });


  


  return (
    <>
      {/* <StyledModalHeader>
        <AccountBalanceIcon />
        <h3>{editable ? "Edit Bank" : "Change Password"}</h3>
      </StyledModalHeader> */}

      <FormikProvider value={formik}>
        <StyledFormBody>
          <Field
            name="oldPassword"
            type="text"
            as={CustomFormInput}
            label="Old Password"
          />
          <Field name="newPassword" type="text" as={CustomFormInput} label="New Password" />
          <Field
            name="confirmNewPassword"
            type="text"
            as={CustomFormInput}
            label="Confirm New Password"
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
