import { Icon, styled } from "@mui/material";
import { Field, FormikProvider, useFormik } from "formik";
import * as Yup from "yup";
import React from "react";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import CustomFormInput from "app/components/CustomInput";
import CustomButton from "app/components/Button";
import { StyledModalHeader } from "app/views/styles";
import apiCall from "app/utils/apiCall";
import { CHANGEPASSWORD } from "app/auth/Constants";
import {
  showToastError,
  showToastSuccess,
} from "app/components/Toast/ToastNotification";
import { useState } from "react";
import { LoadingButton } from "@mui/lab";
import { useNavigate } from "react-router-dom";
import { errorResolver } from "app/utils/utils";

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
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const handleSubmit = async (values, { setSubmitting }) => {
    setLoading(true);

    try {
      const instance = apiCall({ useFormData: false });

      const response = await instance.post(CHANGEPASSWORD, values);
      showToastSuccess(
        response.data.message || "password changed successfully"
      );

      navigate("/");
    } catch (error) {
      showToastError(errorResolver(error));
    } finally {
      setLoading(false); // Reset loading state
      setSubmitting(false); // Reset form submitting state
    }
  };
  const formik = useFormik({
    initialValues: {
      oldPassword: "",
      password: "",
      confirmpassword: "",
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
          <Field
            name="password"
            type="text"
            as={CustomFormInput}
            label="New Password"
          />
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
