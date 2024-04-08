import { Icon, MenuItem, styled } from "@mui/material";
import { Field, FormikProvider, useFormik } from "formik";
import * as Yup from "yup";
import React from "react";
import UpgradeIcon from '@mui/icons-material/Upgrade';
import CustomFormInput from "app/components/CustomInput";
import CustomButton from "app/components/Button";
import { StyledModalHeader } from "app/views/styles";
import CustomSelectInput from "app/components/CustomSelectInput";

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

const validationSchema = Yup.object().shape({
  version: Yup.string().required(" required"),
  description: Yup.string().required(" required"),
  brand:Yup.string().required("required"),
  model: Yup.string().required("required"),
  fix: Yup.string().required("required"),
  specificTerminals: Yup.string().required("required"),
  remarks: Yup.string().required("required"),
  application: Yup.string().required("required"),
});

const brands = [
    {
        name: 'PAX',
        value: '1'
    },{
        name: 'HORIZON PAY',
        value: '2'
    },
] 

const models= [
    {
        name: 'PAX-A920',
        value: 1
    },
    {
        name: 'PAX-A920',
        value: 2
    },
]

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

const AddUpgrade = ({ editable = false }) => {
  const formik = useFormik({
    initialValues: {
      version: "",
      description: "",
      brand: "",
      model: "",
      fix: "",
      specificTerminals: "",
      remarks: "",
      application: "",
    },
    onSubmit: (values) => {},
    validationSchema,
  });

  return (
    <>
      <StyledModalHeader>
        <UpgradeIcon/>
        <h3>{editable ? "Edit Remote Upgrade" : "Add Remote Upgrade"}</h3>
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
            name="description"
            type="text"
            as={CustomFormInput}
            label="Description"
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
          <Field
            name="fix"
            type="text"
            as={CustomFormInput}
            label="Fix"
          />
          <Field
            name="specificTerminals"
            type="text"
            as={CustomFormInput}
            label="Specific Terminals"
          />
          <Field
            name="remarks"
            type="text"
            as={CustomFormInput}
            label="Remarks"
          />
           <Field
            name="application"
            type="file"
            as={CustomFormInput}
            label="Application"
          />
        </StyledFormBody>
        <StyledButtonWrapper>
          <CustomButton color={"primary"} text={"Submit"} />
        </StyledButtonWrapper>
      </FormikProvider>
    </>
  );
};

export default AddUpgrade;
