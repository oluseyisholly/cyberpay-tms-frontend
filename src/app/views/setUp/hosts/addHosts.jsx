import { MenuItem, styled } from "@mui/material";
import { Field, FormikProvider, useFormik } from "formik";
import * as Yup from "yup";
import React, {useEffect, useState} from "react";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import CustomFormInput from "app/components/CustomInput";
import { LoadingButton } from "@mui/lab";
import { StyledModalHeader } from "app/views/styles";
import CustomSelectInput from "app/components/CustomSelectInput";
import { CREATEHOST, EDITHOST } from "app/auth/Constants";
import apiCall from "app/utils/apiCall";
import { showToastError, showToastSuccess } from "app/components/Toast/ToastNotification";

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
  ssl: Yup.string().required("required"),
  ip: Yup.string().required("required"),
  port: Yup.string().required("required"),
  friendlyname: Yup.string().required("required"),
  mestype: Yup.string().required("required"),
  remark: Yup.string().required("required"),

});

const ssl = [
  { label: "Available", value: true },
  { label: "Not Available", value: false },
];
const sslOptions = ssl.map((option) => (
  <MenuItem key={option.value.toString()} value={option.value}>
    {option.label}
  </MenuItem>
));

const AddHosts = ({ editable = false, hostData, onClose, handleGetAllHosts}) => {
  const [loading, setLoading] = useState(false)
 
  const handleSubmit = async (values, { setSubmitting }) => {
    setLoading(true); 
    try {
      const instance = apiCall({ useFormData: false });

      let response;
      if (editable) {
        response = await instance.patch(`${EDITHOST}${hostData.id}`, values); 
        showToastSuccess(response.data.message || "Host updated successfully");
        onClose();
        handleGetAllHosts();
      } else {
        response = await instance.post(CREATEHOST, values);
        showToastSuccess(response.data.message || "Host created successfully");
        onClose();
        handleGetAllHosts();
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
      ssl: false,
      name: "",
      ip: "",
      port: "",
      friendlyname: "",
       mestype: "",
      remark: ""
    },
    onSubmit: handleSubmit,
    validationSchema,
  });
  useEffect(() => {
    if (editable && hostData) {
      formik.setValues({
        name: hostData.name,
        ssl: hostData.ssl,
        ip: hostData.ip,
        port: hostData.port ? String(hostData.port) : "", 
        friendlyname: hostData.friendlyname,
        mestype: hostData.mestype,
        remark: hostData.remark,

      });
    }
  }, [editable, hostData]);


  return (
    <>
      <StyledModalHeader>
        <AccountBalanceIcon />
        <h3>{editable ? "Edit Host" : "Add Host"}</h3>
      </StyledModalHeader>

      <FormikProvider value={formik}>
        <StyledFormBody>
          <Field name="name" type="text" as={CustomFormInput} label="Name" />
          <Field
            name="ssl"
            type="text"
            as={CustomSelectInput}
            label="SSL"
            options={sslOptions}
          />
          <Field name="ip" type="text" as={CustomFormInput} label="IP" />
          <Field name="port" type="text" as={CustomFormInput} label="Port" />
          <Field
            name="friendlyname"
            type="text"
            as={CustomFormInput}
            label="Friendly Name"
          />
          <Field name="mestype" type="text" as={CustomFormInput} label="Mestype" />
          <Field
            name="remark"
            type="text"
            as={CustomFormInput}
            label="Remark"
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

export default AddHosts;
