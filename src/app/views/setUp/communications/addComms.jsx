import { Icon, MenuItem, styled } from "@mui/material";
import { Field, FormikProvider, useFormik } from "formik";
import * as Yup from "yup";
import React from "react";
import WifiCalling3Icon from '@mui/icons-material/WifiCalling3';
import CustomFormInput from "app/components/CustomInput";
import CustomButton from "app/components/Button";
import { StyledModalHeader } from "app/views/styles";
import apiCall from "app/utils/apiCall";
import { showToastError, showToastSuccess } from "app/components/Toast/ToastNotification";
import { EDITCOMMS, CREATECOMMS } from "app/auth/Constants";
import { useState, useEffect } from "react";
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
  port: Yup.number().required(" required"),
  commstype: Yup.string().required(" required"),
  username: Yup.string().required(" required"),
  gateway: Yup.string().required(" required"),
  ip: Yup.string().required(" required"),
  ipmode: Yup.string().required(" required"),
  apn: Yup.string().required(" required"),
  password: Yup.string().required(" required"),
  remarks: Yup.string().required(" required")

});

// const ssl = [
//   {
//     name: "Available",
//     code: "059",
//   },
//   {
//     name: "Not Available",
//     code: "050",
//   },
// ];

// const sslOptions = ssl.map((item) => (
//   <MenuItem key={item?.code} value={item?.name}>
//     {item?.name}
//   </MenuItem>
// ));

const AddComms = ({ editable = false, CommsData, onClose,handleGetAllComms }) => {
  const [loading , setLoading] = useState(false)
  const handleSubmit = async (values, { setSubmitting }) => {
    setLoading(true); 

    try {
      const instance = apiCall({ useFormData: false });
      let response;
      if (editable) {
        response = await instance.patch(`${EDITCOMMS}/${CommsData.id}`, values); 
        showToastSuccess(response.data.message || "Comms updated successfully, Kindly reload page");
        onClose();
        handleGetAllComms();

      } else {
        response = await instance.post(CREATECOMMS, values);
        showToastSuccess(response.data.message || "Comms created successfully, Kindly reload page");
        onClose();
        handleGetAllComms();
      }
    } catch (error) {
      const errorMessage = error?.response?.data?.message || "Operation failed";
      showToastError(errorMessage);
    } finally {
      setLoading(false); 
      setSubmitting(false); 
    }
  };
  const formik = useFormik({
    initialValues:{
      commstype: "",
      username: "",
      gateway: "",
      ip: "",
      port: 0,
      ipmode: "",
      apn: "",
      password: "",
      name: "",
      remarks: ""
    },
    onSubmit: handleSubmit,
    validationSchema,
  });

  useEffect(() => {
    if (editable && CommsData) {
      formik.setValues({
        name: CommsData.name,
        ip: CommsData.ip,
        port: Number(CommsData.port),
        commstype: CommsData.commstype,
        username: CommsData.username,
        gateway: CommsData.gateway,
        ipmode: CommsData.ipmode,
        apn: CommsData.apn,
        password: CommsData.password,
        remarks: CommsData.remarks
      });
    }
  }, [editable, CommsData]);


  return (
    <>
      <StyledModalHeader>
        <WifiCalling3Icon />
        <h3>{editable ? "Edit Communications" : "Add Communications"}</h3>
      </StyledModalHeader>

      <FormikProvider value={formik}>
  <form onSubmit={formik.handleSubmit}>
    <StyledFormBody>
      <Field name="name" type="text" as={CustomFormInput} label="Name" />
      <Field name="ip" type="text" as={CustomFormInput} label="IP" />
      <Field name="port" type="number" as={CustomFormInput} label="Port" />
      <Field name="commstype"  type="text" as={CustomFormInput} label="Comm Type" />
      <Field name="username" type="text" as={CustomFormInput} label="Username" />
      <Field name="gateway" type="text" as={CustomFormInput} label="Gateway" />
      <Field name="ipmode" type="text" as={CustomFormInput} label="IP mode" />
      <Field name="apn" type="text" as={CustomFormInput} label="APN" />
      <Field
        name="password"
        type="text"
        as={CustomFormInput}
        label="Password"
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
        disabled={loading}
      >
        Submit
      </LoadingButton>
    </StyledButtonWrapper>
  </form>
</FormikProvider>

    </>
  );
};

export default AddComms;
