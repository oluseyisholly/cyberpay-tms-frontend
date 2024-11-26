import { MenuItem, styled } from "@mui/material";
import { Field, FormikProvider, useFormik } from "formik";
import * as Yup from "yup";
import React, { useState } from "react";
import ImageIcon from "@mui/icons-material/Image";
import CustomFormInput from "app/components/CustomInput";
import { StyledModalHeader } from "app/views/styles";
import CustomSelectInput from "app/components/CustomSelectInput";
import { CREATELOGO } from "app/auth/Constants";
import apiCall from "app/utils/apiCall";
import {
  showToastError,
  showToastSuccess,
} from "app/components/Toast/ToastNotification";
import { LoadingButton } from "@mui/lab";

const StyledFormBody = styled("div")(() => ({
  display: "grid",
  gap: "7px",
  marginBlock: "10px",
}));

const StyledButtonWrapper = styled("div")(() => ({
  display: "flex",
  justifyContent: "end",
  marginBlock: "30px",
}));

const validationSchema = Yup.object().shape({
  version: Yup.string().required(" required"),
  description: Yup.string().required(" required"),
  bankcode: Yup.string().required("required"),
  bankname: Yup.string().required("required"),
  isreceipt: Yup.string().required("required"),
  remarks: Yup.string().required("required"),
  logo: Yup.mixed().required("required"),
});

const isReceiptOptions = [
  { label: "Yes", value: "true" },
  { label: "No", value: "false" },
];

const AddLogo = ({ onClose, allbanks, handleGetAllLogo }) => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values, { setSubmitting }) => {
    setLoading(true);
    const formData = new FormData();
    formData.append("version", values.version);
    formData.append("description", values.description);
    formData.append("bankname", values.bankname);
    formData.append("bankcode", values.bankcode);
    formData.append("isreceipt", values.isreceipt);
    formData.append("remarks", values.remarks);
    formData.append("logo", values.logo);
    try {
      const instance = apiCall({ useFormData: true });
      const response = await instance.post(CREATELOGO, formData);
      showToastSuccess(response.data.message || "Logo created successfully");
      onClose();
      await handleGetAllLogo();
    } catch (error) {
      const errorMessage = error?.response?.data?.message || "Operation failed";
      showToastError(errorMessage);
    } finally {
      setLoading(false);
      setSubmitting(false);
    }
  };

  const formik = useFormik({
    initialValues: {
      version: "",
      description: "",
      bankname: "",
      bankcode: "",
      isreceipt: "",
      remarks: "",
      logo: null,
    },
    onSubmit: handleSubmit,
    validationSchema,
  });

  const handleBankChange = (event) => {
    const selectedBank = allbanks.find(
      (bank) => bank.name === event.target.value
    );
    formik.setFieldValue("bankname", selectedBank.name);
    formik.setFieldValue("bankcode", selectedBank.code);
  };

  const handleFileChange = (event) => {
    formik.setFieldValue("logo", event.currentTarget.files[0]);
  };

  const bankOptions = allbanks.map((item) => (
    <MenuItem key={item.bankcode} value={item.name}>
      {item.name}
    </MenuItem>
  ));

  return (
    <>
      <StyledModalHeader>
        <ImageIcon />
        <h3>Add Logo</h3>
      </StyledModalHeader>

      <FormikProvider value={formik}>
        <StyledFormBody>
          <Field
            name="version"
            type="text"
            as={CustomFormInput}
            label="Version"
          />
          <Field
            name="bankname"
            type="text"
            as={CustomSelectInput}
            label="Bank"
            options={bankOptions}
            onChange={handleBankChange}
          />
          <Field
            name="bankcode"
            type="text"
            as={CustomFormInput}
            label="Bank Code"
            disabled={true}
            readOnly
          />
          <Field
            name="description"
            type="text"
            as={CustomFormInput}
            label="Description"
          />
          <Field
            name="remarks"
            type="text"
            as={CustomFormInput}
            label="Remarks"
          />
          <Field
            name="isreceipt"
            type="text"
            as={CustomSelectInput}
            label="Is Receipt"
            options={isReceiptOptions.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          />
          <label htmlFor="logo">Logo</label>
          <input
            id="logo"
            name="logo"
            type="file"
            onChange={handleFileChange}
            accept="image/*"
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

export default AddLogo;
