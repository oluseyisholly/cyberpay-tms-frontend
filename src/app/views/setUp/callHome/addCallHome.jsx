import { Icon, MenuItem, styled } from "@mui/material";
import { Field, FormikProvider, useFormik } from "formik";
import * as Yup from "yup";
import React from "react";
import WifiCalling3Icon from "@mui/icons-material/WifiCalling3";
import CustomFormInput from "app/components/CustomInput";
import CustomButton from "app/components/Button";
import { StyledModalHeader } from "app/views/styles";
import apiCall from "app/utils/apiCall";
import {
  showToastError,
  showToastSuccess,
} from "app/components/Toast/ToastNotification";
import { EDITCALLHOME, CREATECALLHOME } from "app/auth/Constants";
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
  name: Yup.string().required("required"),
  ip: Yup.string().required("required"),
  port: Yup.number().required(" required"),
  interval: Yup.number().required("required"),
  remotedownloadtime: Yup.string().required(" required"),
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

const AddCallHome = ({
  editable = false,
  CallHomeData,
  onClose,
  handleGetAllCallHome,
}) => {
  const [loading, setLoading] = useState(false);
  const handleSubmit = async (values, { setSubmitting }) => {
    setLoading(true);

    try {
      const instance = apiCall({ useFormData: false });
      let response;
      if (editable) {
        response = await instance.patch(
          `${EDITCALLHOME}/${CallHomeData.id}`,
          values
        );
        showToastSuccess(
          response.data.message ||
            "callhome updated successfully, Kindly reload page"
        );
        onClose();
        handleGetAllCallHome();
      } else {
        response = await instance.post(CREATECALLHOME, values);
        showToastSuccess(
          response.data.message ||
            "callhome created successfully, Kindly reload page"
        );
        onClose();
        handleGetAllCallHome();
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
    initialValues: {
      name: "",
      ip: "",
      port: 0,
      interval: 0,
      remotedownloadtime: "",
    },
    onSubmit: handleSubmit,
    validationSchema,
  });

  useEffect(() => {
    if (editable && CallHomeData) {
      formik.setValues({
        name: CallHomeData.name,
        ip: CallHomeData.ip,
        port: Number(CallHomeData.port),
        interval: Number(CallHomeData.interval),
        remotedownloadtime: CallHomeData.remotedownloadtime,
      });
    }
  }, [editable, CallHomeData]);

  return (
    <>
      <StyledModalHeader>
        <WifiCalling3Icon />
        <h3>{editable ? "Edit Call Home" : "Add Call Home"}</h3>
      </StyledModalHeader>

      <form onSubmit={formik.handleSubmit}>

      <FormikProvider value={formik}>
        <StyledFormBody>
          <Field name="name" type="text" as={CustomFormInput} label="Name" />
          <Field name="ip" type="text" as={CustomFormInput} label="IP" />
          <Field name="port" type="number" as={CustomFormInput} label="Port" />
          <Field
            name="interval"
            type="number"
            as={CustomFormInput}
            label="Interval"
          />
          <Field
            name="remotedownloadtime"
            type="text"
            as={CustomFormInput}
            label="Download Time"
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
      </FormikProvider>
      </form>
    </>
  );
};

export default AddCallHome;
