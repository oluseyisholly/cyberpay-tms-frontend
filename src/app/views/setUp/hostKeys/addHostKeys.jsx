import { Icon, styled } from "@mui/material";
import { Field, FormikProvider, useFormik } from "formik";
import * as Yup from "yup";
import React from "react";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import CustomFormInput from "app/components/CustomInput";
import CustomButton from "app/components/Button";
import { StyledModalHeader } from "app/views/styles";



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

const AddHostKeys = ({ editable = false }) => {
  const formik = useFormik({
    initialValues: {
      name: "",
      key: "",
    },
    onSubmit: (values) => {},
    validationSchema,
  });

  return (
    <>
      <StyledModalHeader>
        <AccountBalanceIcon />
        <h3>{editable ? "Edit Host Keys" : "Add Host Keys"}</h3>
      </StyledModalHeader>

      <FormikProvider value={formik}>
        <StyledFormBody>
          <Field
            name="name"
            type="text"
            as={CustomFormInput}
            label="Name"
          />
          <Field
            name="key"
            type="text"
            as={CustomFormInput}
            label="Key"
          />
        </StyledFormBody>
        <StyledButtonWrapper>
          <CustomButton color={"primary"} text={"Submit"} />
        </StyledButtonWrapper>
      </FormikProvider>
    </>
  );
};

export default AddHostKeys;
