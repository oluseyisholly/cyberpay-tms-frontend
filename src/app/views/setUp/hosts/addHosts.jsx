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
  key: Yup.string().required("required"),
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

const AddHosts = ({ editable = false }) => {
  const formik = useFormik({
    initialValues: {
      ssl: "",
      name: "",
      ip: "",
      port: "",
      friendlyName: "",
    },
    onSubmit: (values) => {},
    validationSchema,
  });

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
            name="friendlyName"
            type="text"
            as={CustomFormInput}
            label="Friendly Name"
          />
        </StyledFormBody>
        <StyledButtonWrapper>
          <CustomButton color={"primary"} text={"Submit"} />
        </StyledButtonWrapper>
      </FormikProvider>
    </>
  );
};

export default AddHosts;
