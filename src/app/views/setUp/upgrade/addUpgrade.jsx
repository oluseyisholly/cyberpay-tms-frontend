import { Icon, MenuItem, styled } from "@mui/material";
import { Field, FormikProvider, useFormik } from "formik";
import * as Yup from "yup";
import React, { useState } from "react";
import UpgradeIcon from "@mui/icons-material/Upgrade";
import CustomFormInput from "app/components/CustomInput";
import CustomButton from "app/components/Button";
import { StyledModalHeader } from "app/views/styles";
import apiCall from "app/utils/apiCall";
import {
  showToastError,
  showToastSuccess,
} from "app/components/Toast/ToastNotification";
import { CREATEUPGRADE } from "app/auth/Constants";
import CustomSelectInput from "app/components/CustomSelectInput";
import { LoadingButton } from "@mui/lab";
const StyledFormBody = styled("div")(() => ({
  display: "grid",
  gap: "7px",
  marginBlock: "30px",
}));

const StyledButtonWrapper = styled("div")(() => ({
  display: "flex",
  justifyContent: "end",
  marginBlock: "30px",
}));

const StyledMenu = styled("menu")(() => ({
  paddingInlineStart: "0px",
  color: "red",
  marginBlock: "1px",
  fontSize: "13px",
}));

const validationSchema = Yup.object().shape({
  version: Yup.string().required(" required"),
  description: Yup.string(),
  brand: Yup.string().required("required"),
  model: Yup.string().required("required"),
  fix: Yup.string().required("required"),
  remarks: Yup.string(),
  upload: Yup.mixed().required("required"),
  terminals: Yup.string().required("required"),
});

const brands = [
  {
    name: "PAX",
    value: "1",
  },
  {
    name: "HORIZON PAY",
    value: "2",
  },
];

const models = [
  {
    name: "PAX-D210",
    value: 1,
  },
  {
    name: "PAX-A910s",
    value: 2,
  },
  {
    name: "PAX-A920",
    value: 3,
  },
  {
    name: "PAX-A920 PRO",
    value: 4,
  },
  {
    name: "HORIZONPAY-K11",
    value: 5,
  },
];

const brandOptions = brands.map((item) => (
  <MenuItem key={item?.code} value={item?.name}>
    {item?.name}
  </MenuItem>
));

const modelOptions = models.map((item) => (
  <MenuItem key={item?.code} value={item?.name}>
    {item?.name}
  </MenuItem>
));

const AddUpgrade = ({ onClose, handleGetAllUpgrade }) => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values, { setSubmitting }) => {
    setLoading(true);
    try {
      const instance = apiCall({ useFormData: true });
      let response;
      const formData = new FormData();
      formData.append("version", values.version);
      formData.append("description", values.description);
      formData.append("brand", values.brand);
      formData.append("model", values.model);
      formData.append("fix", values.fix);
      formData.append("remarks", values.remarks);
      formData.append("upload", values.upload);
      formData.append("terminals", values.terminals);

      response = await instance.post(CREATEUPGRADE, formData);
      showToastSuccess(response.data.message || "Host created successfully");
      onClose();
      handleGetAllUpgrade();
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
      version: "",
      description: "",
      brand: "",
      model: "",
      fix: "",
      remarks: "",
      upload: null,
      terminals: "",
    },
    onSubmit: handleSubmit,
    validationSchema,
  });
  const handleFileChange = (event) => {
    const file = event.currentTarget.files[0];
    formik.setFieldValue("upload", file);
  };

  return (
    <>
      <StyledModalHeader>
        <UpgradeIcon />
        <h3>Add Remote Upgrade</h3>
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
            name="brand"
            type="text"
            as={CustomSelectInput}
            label="Brand"
            options={brandOptions}
          />
          <Field
            name="model"
            type="text"
            as={CustomSelectInput}
            label="Model"
            options={modelOptions}
          />
          <Field name="fix" type="text" as={CustomFormInput} label="Fix" />

          <Field
            name="terminals"
            type="text"
            as={CustomFormInput}
            label="Terminals"
          />
          <Field
            name="remarks"
            type="text"
            as={CustomFormInput}
            label="Remarks"
            asterisk={false}
          />
          <Field
            name="description"
            type="text"
            as={CustomFormInput}
            label="Description"
            asterisk={false}
          />
          <label htmlFor="upload">upload</label>
          <input
            id="upload"
            name="upload"
            type="file"
            onChange={handleFileChange}
            accept=".apk,.aab,.sh,.deb,.rpm"
          />
           {formik.errors.upload && (
            <StyledMenu>
              <span>&#42;</span>
              {formik.errors.upload}
            </StyledMenu>
          )}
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

export default AddUpgrade;
