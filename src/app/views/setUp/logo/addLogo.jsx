import { Icon, MenuItem, styled } from "@mui/material";
import { Field, FormikProvider, useFormik } from "formik";
import * as Yup from "yup";
import React from "react";
import ImageIcon from '@mui/icons-material/Image';
import CustomFormInput from "app/components/CustomInput";
import CustomButton from "app/components/Button";
import { StyledModalHeader } from "app/views/styles";
import CustomSelectInput from "app/components/CustomSelectInput";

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
    brand:Yup.string().required("required"),
    model: Yup.string().required("required"),
    remarks: Yup.string().required("required"),
    application: Yup.string().required("required"),
});


const brands = [
    {
        name: 'Background',
        value: '1'
    },{
        name: 'Reciept',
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


const banks = [
    {
      name: "Zenith",
      code: "059",
    },
    {
      name: "Access",
      code: "050",
    },
    {
      name: "WEMA",
      code: "051",
    },
  ];

const brandOptions = brands.map((item) => (
  <MenuItem key={item?.code} value={item?.name}>
    {item?.name}
  </MenuItem>
));

const bankOptions = banks.map((item) => (
    <MenuItem key={item?.code} value={item?.name}>
      {item?.name}
    </MenuItem>
  ));

const AddLogo = ({ editable = false }) => {
  const formik = useFormik({
    initialValues: {
      version: "",
      description: "",
      brand: "",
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
        <ImageIcon/>
        <h3>{editable ? "Edit Logo" : "Add Logo"}</h3>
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
            name="bank"
            type="text"
            as={CustomSelectInput}
            label="Bank"
            options={bankOptions}
          />
          <Field
            name="brand"
            type="text"
            as={CustomSelectInput}
            label="Brand"
            options={brandOptions}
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
            name="application"
            type="file"
            as={CustomFormInput}
            label="Logo File"
          />
        </StyledFormBody>
        <StyledButtonWrapper>
          <CustomButton color={"primary"} text={"Submit"} />
        </StyledButtonWrapper>
      </FormikProvider>
    </>
  );
};

export default AddLogo;
