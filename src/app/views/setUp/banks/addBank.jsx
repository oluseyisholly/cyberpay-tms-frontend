import { useState, useEffect } from "react";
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
import { EDITBANK } from "app/auth/Constants";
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

const AddBank = ({ editable = false, bankData, onClose }) => {
  const [loading, setLoading] = useState(false); // State for loading status

  const handleSubmit = async (values, { setSubmitting }) => {
    setLoading(true); // Set loading state to true when API call starts
    try {
      const instance = apiCall({ useFormData: false });

      let response;
      if (editable) {
        response = await instance.patch(`${EDITBANK}${bankData.id}`, values); // EDITBANK should be the edit endpoint
        showToastSuccess(response.data.message || "Bank updated successfully");
        onClose();
      } else {
        response = await instance.post(CREATEBANK, values);
        showToastSuccess(response.data.message || "Bank created successfully");
        onClose();
      }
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
      code: "",
      remarks: "",
    },
    validationSchema,
    onSubmit: handleSubmit,
  });
  useEffect(() => {
    if (editable && bankData) {
      formik.setValues({
        name: bankData.name,
        code: bankData.code,
        remarks: bankData.remarks,
      });
    }
  }, [editable, bankData, formik]);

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
