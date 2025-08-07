import { styled } from "@mui/material";
import { Field, FormikProvider, useFormik } from "formik";
import * as Yup from "yup";
import React from "react";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import CustomFormInput from "app/components/CustomInput";
import { StyledModalHeader } from "app/views/styles";
import apiCall from "app/utils/apiCall";
import { useState, useEffect } from "react";
import {
  showToastError,
  showToastSuccess,
} from "app/components/Toast/ToastNotification";
import { EDITKEY, CREATEKEY } from "app/auth/Constants";
import { LoadingButton } from "@mui/lab";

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
  component1: Yup.string().required("required"),
  component2: Yup.string().required("required"),
});

const AddHostKeys = ({
  editable = false,
  hostkeyData,
  onClose,
  handleGetAllKeys,
}) => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values, { setSubmitting }) => {
    setLoading(true);
    try {
      const instance = apiCall({ useFormData: false });

      let response;
      if (editable) {
        response = await instance.patch(`${EDITKEY}${hostkeyData.id}`, values);
        showToastSuccess(
          response.data.message || "Host key updated successfully"
        );
        onClose();
      } else {
        response = await instance.post(CREATEKEY, values);
        showToastSuccess(
          response.data.message || "Host key created successfully"
        );
        onClose();
      }

      handleGetAllKeys();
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
      name: "",
      component1: "",
      component2: "",
    },
    onSubmit: handleSubmit,
    validationSchema,
  });
  useEffect(() => {
    if (editable && hostkeyData) {
      formik.setValues({
        name: hostkeyData.name,
        component1: hostkeyData.component1,
        component2: hostkeyData.component2,
      });
    }
  }, [editable, hostkeyData]);

  return (
    <>
      <StyledModalHeader>
        <AccountBalanceIcon />
        <h3>{editable ? "Edit Host Keys" : "Add Host Keys"}</h3>
      </StyledModalHeader>

      <FormikProvider value={formik}>
        <StyledFormBody>
          <Field name="name" type="text" as={CustomFormInput} label="Name" />
          <Field
            name="component1"
            type="text"
            as={CustomFormInput}
            label="Component 1"
          />
          <Field
            name="component2"
            type="text"
            as={CustomFormInput}
            label="component 2"
          />
        </StyledFormBody>
        <StyledButtonWrapper>
          <LoadingButton
            type="submit"
            color="primary"
            loading={loading}
            variant="contained"
            sx={{ my: 2 }}
            onClick={() => formik.handleSubmit()} // Ensure this calls formik.handleSubmit()
            disabled={loading}
          >
            Submit
          </LoadingButton>
        </StyledButtonWrapper>
      </FormikProvider>
    </>
  );
};

export default AddHostKeys;
