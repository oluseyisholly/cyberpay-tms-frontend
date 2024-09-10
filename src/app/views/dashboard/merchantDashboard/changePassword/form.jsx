import { Icon, styled } from "@mui/material";
import { Field, FormikProvider, useFormik } from "formik";
import * as Yup from "yup";
import React from "react";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import CustomFormInput from "app/components/CustomInput";
import CustomButton from "app/components/Button";
import { StyledModalHeader } from "app/views/styles";
import apiCallForMerchant from "app/utils/merchantapiCall";
import { CHANGEMERCHANTPASSWORD } from "app/auth/Constants";
import { showToastError, showToastSuccess } from "app/components/Toast/ToastNotification";
import { useState } from "react";
import { LoadingButton } from "@mui/lab";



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
  password: Yup.string().required(" required"),
  oldPassword: Yup.string().required("required"),
  confirmpassword: Yup.string().required("required"),
});

const Form = ({ editable = false }) => {
  const [loading, setLoading]= useState(false)
  const handleSubmit = async (values, { setSubmitting }) => {
    setLoading(true);
    try {
      const instance = apiCallForMerchant({ useFormData: false });
  
    
       const response = await instance.post(CHANGEMERCHANTPASSWORD, values);
        showToastSuccess(
          response.data.message || "password changed successfully"
        );
        window.location.reload();

      
    } catch (error) {
      const errorMessage = error?.response?.data?.message || "Operation failed";
      showToastError(errorMessage);
    } finally {
      setLoading(false); // Reset loading state
      setSubmitting(false); // Reset form submitting state
    }
  };
  const formik = useFormik({
    initialValues: {
      oldPassword: "",
      password: "",
      confirmpassword: ""
    },
    onSubmit: handleSubmit,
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
          <Field name="password" type="text" as={CustomFormInput} label="New Password" />
          <Field
            name="confirmpassword"
            type="text"
            as={CustomFormInput}
            label="Confirm New Password"
          />
        </StyledFormBody>
        <StyledButtonWrapper>
        <LoadingButton
            type="submit"
            color="primary"
            loading={loading}
            variant="contained"
            sx={{ my: 2 }}
            onClick={() => formik.handleSubmit()} 
            disabled={loading}
          >
            Submit
          </LoadingButton> 
        </StyledButtonWrapper>
      </FormikProvider>
    </>
  );
};

export default Form;
