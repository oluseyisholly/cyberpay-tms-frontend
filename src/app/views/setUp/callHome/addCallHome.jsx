import { Icon, MenuItem, styled } from "@mui/material";
import { Field, FormikProvider, useFormik } from "formik";
import * as Yup from "yup";
import React from "react";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import CustomFormInput from "app/components/CustomInput";
import CustomButton from "app/components/Button";
import { StyledModalHeader } from "app/views/styles";
import CustomSelectInput from "app/components/CustomSelectInput";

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
  ip: Yup.string().required("required"),
  port: Yup.string().required(" required"),
  interval: Yup.string().required("required"),
  downloadTime: Yup.string().required(" required"),
  count: Yup.string().required("required"),
});

const ssl = [
  {
    name: "Available",
    code: "059",
  },
  {
    name: "Not Available",
    code: "050",
  },
];

const sslOptions = ssl.map((item) => (
  <MenuItem key={item?.code} value={item?.name}>
    {item?.name}
  </MenuItem>
));

const AddCallHome = ({ editable = false }) => {
  const formik = useFormik({
    initialValues: {
      name: "",
      ip: "",
      port: "",
      interval: "",
      downloadTime: "",
      count: "",
    },
    onSubmit: (values) => {},
    validationSchema,
  });

  return (
    <>
      <StyledModalHeader>
        <AccountBalanceIcon />
        <h3>{editable ? "Edit Call Home" : "Add Call Home"}</h3>
      </StyledModalHeader>

      <FormikProvider value={formik}>
        <StyledFormBody>
          <Field name="name" type="text" as={CustomFormInput} label="Name" />
          <Field name="ip" type="text" as={CustomFormInput} label="IP" />
          <Field name="port" type="text" as={CustomFormInput} label="Port" />
          <Field
            name="interval"
            type="text"
            as={CustomFormInput}
            label="Interval"
          />
          <Field
            name="downloadTime"
            type="text"
            as={CustomFormInput}
            label="Download Time"
          />
          <Field
            name="count"
            type="text"
            as={CustomFormInput}
            label="Count"
          />
        </StyledFormBody>
        <StyledButtonWrapper>
          <CustomButton color={"primary"} text={"Submit"} />
        </StyledButtonWrapper>
      </FormikProvider>
    </>
  );
};

export default AddCallHome;
