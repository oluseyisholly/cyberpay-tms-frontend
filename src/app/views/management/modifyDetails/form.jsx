import { styled } from "@mui/material";
import { Field, FormikProvider, useFormik } from "formik";
import * as Yup from "yup";
import React, { useState } from "react";
import CustomFormInput from "app/components/CustomInput";
import { MODIFYUSER } from "app/auth/Constants";
import apiCall from "app/utils/apiCall";
import {
  showToastError,
  showToastSuccess,
} from "app/components/Toast/ToastNotification";
import { LoadingButton } from "@mui/lab";
import useAuth from "app/hooks/useAuth";
import { useEffect } from "react";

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
  fullname: Yup.string().required(" required"),
  email: Yup.string().required(" required"),
  phonenumber: Yup.string().required(" required"),
});

const Form = ({ editable = false }) => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values, { setSubmitting }) => {
    setLoading(true);
    try {
      const instance = apiCall({ useFormData: false });

      const response = await instance.patch(MODIFYUSER, values);
      sessionStorage.setItem("fullName", values.fullname);
      sessionStorage.setItem("phonenumber", values.phonenumber);
      showToastSuccess(response.data.message || "User modified successfully");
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
      fullname: sessionStorage.getItem("fullName") || "",
      email: sessionStorage.getItem("email") || "",
      phonenumber: sessionStorage.getItem("phonenumber") || "",
    },
    onSubmit: handleSubmit,
    validationSchema,
  });

  return (
    <>
      {/* <StyledModalHeader>
        <AccountBalanceIcon />
        <h3>{editable ? "Edit Bank" : "Modify Details"}</h3>
      </StyledModalHeader> */}

      <FormikProvider value={formik}>
        <StyledFormBody>
          <Field
            name="email"
            type="text"
            as={CustomFormInput}
            label="Email Address"
            disabled={true}
          />
          <Field
            name="fullname"
            type="text"
            as={CustomFormInput}
            label="Full Name"
          />
          <Field
            name="phonenumber"
            type="text"
            as={CustomFormInput}
            label="Phone Number"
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
