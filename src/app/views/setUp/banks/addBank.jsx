import { useState } from "react";
import { styled } from "@mui/material";
import { Field, FormikProvider, useFormik } from "formik";
import * as Yup from "yup";
import React from "react";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import CustomFormInput from "app/components/CustomInput";
import { StyledModalHeader } from "app/views/styles";
import apiCall from "app/utils/apiCall";
import { showToastError, showToastSuccess } from "app/components/Toast/ToastNotification";
import { CREATEBANK } from "app/auth/Constants";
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
  code: Yup.number()
    .typeError('must be a number')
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
  const [loading, setLoading] = useState(false); // State for loading status

  const CreateBanks = async (values, { setSubmitting }) => {
    setLoading(true); // Set loading state to true when API call starts
    try {
      console.log("Values to send:", values);
      const response = await apiCall({ useFormData: false }).post(CREATEBANK, values);
      console.log('response: ', response.data);
      showToastSuccess("Bank created successfully");
    } catch (error) {
      console.log('error', error);
      const errorMessage = error?.response?.data?.message || "Creation failed";
      showToastError(errorMessage);
    } finally {
      setLoading(false); // Reset loading state
      setSubmitting(false); // Reset form submitting state
    }
  };

  const formik = useFormik({
    initialValues: {
      name: "",
      code: "",
      remarks: "",
    },
    validationSchema,
    onSubmit: CreateBanks,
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
          <Field
            name="code"
            type="text"
            as={CustomFormInput}
            label="Code"
          />
          <Field
            name="remarks"
            type="text"
            as={CustomFormInput}
            label="Remarks"
          />
        </StyledFormBody>
        <StyledButtonWrapper>
          
        <LoadingButton
                      type="submit"
                      color="primary"
                      loading={loading}
                      variant="contained"
                      sx={{ my: 2 }}
                      onClick={formik.handleSubmit}
                      disabled={loading} // Disable button when loading

                    >
                      Submit
                    </LoadingButton>
          
        </StyledButtonWrapper>
      </FormikProvider>
    </>
  );
};

export default AddBank;
