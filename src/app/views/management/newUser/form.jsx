import { MenuItem, styled } from "@mui/material";
import { Field, FormikProvider, useFormik } from "formik";
import * as Yup from "yup";
import React from "react";
import CustomFormInput from "app/components/CustomInput";
import apiCall from "app/utils/apiCall";
import {
  showToastError,
  showToastSuccess,
} from "app/components/Toast/ToastNotification";
import { CREATEUSER } from "app/auth/Constants";
import { useState } from "react";
import { LoadingButton } from "@mui/lab";
import CustomSelectInput from "app/components/CustomSelectInput";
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
  fullname: Yup.string().required(" required"),
  email: Yup.string().email().required(" required"),
  username: Yup.string().required(" required"),
  phonenumber: Yup.string().required(" required"),
  usertype: Yup.string().required(" required"),
});

const Form = () => {
  const [loading, setLoading] = useState(false);
  const handleSubmit = async (values, { setSubmitting }) => {
    setLoading(true);
    try {
      const instance = apiCall({ useFormData: false });

      const response = await instance.post(CREATEUSER, values);
      showToastSuccess(response.data.message || "User created successfully");
    } catch (error) {
      showToastError(errorResolver(error));
    } finally {
      setLoading(false); // Reset loading state
      setSubmitting(false); // Reset form submitting state
    }
  };

  const formik = useFormik({
    initialValues: {
      fullname: "",
      username: "",
      email: "",
      phonenumber: "",
      usertype: "",
    },
    onSubmit: handleSubmit,
    validationSchema,
  });

  const userTypeOptionsJsx = userTypeOptions.map((item) => (
    <MenuItem key={item?.value} value={item?.value}>
      {item?.label}
    </MenuItem>
  ));

  return (
    <>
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
            name="username"
            type="text"
            as={CustomFormInput}
            label="User Name"
          />
          <Field
            name="phonenumber"
            type="text"
            as={CustomFormInput}
            label="Phone Number"
          />
          <Field
            name="usertype"
            as={CustomSelectInput}
            options={userTypeOptionsJsx}
            label="User Type"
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

const userTypeOptions = [
  {
    label: "Checker",
    value: "checker",
  },
  {
    label: "Maker",
    value: "maker",
  },
];

export default Form;
