import { Icon, MenuItem, styled } from "@mui/material";
import { Field, FormikProvider, useFormik } from "formik";
import * as Yup from "yup";
import React from "react";
import ImageIcon from "@mui/icons-material/Image";
import CustomFormInput from "app/components/CustomInput";
import CustomButton from "app/components/Button";
import { StyledModalHeader } from "app/views/styles";
import CustomSelectInput from "app/components/CustomSelectInput";



const StyledFormBody = styled("div")(() => ({
    display: "grid",
    gap: "10px",
    columnGap: "30px",
    gridTemplateColumns: "repeat(2, 1fr)",
    marginBlock: "30px",
  
  }));

const StyledButtonWrapper = styled("div")(() => ({
  display: "flex",
  justifyContent: "end",
  marginBlock: "30px",
}));

const validationSchema = Yup.object().shape({
  name: Yup.string().required(" required"),
  banks: Yup.string().required(" required"),
  communications: Yup.string().required("required"),
  reciept: Yup.string().required("required"),
  recieptLogo: Yup.string().required("required"),
  backgroundLogo: Yup.string().required("required"),
  callHome: Yup.string().required("required"),
  emvHost: Yup.string().required("required"),
  ussdHost: Yup.string().required("required"),
  emvHostKeys: Yup.string().required("required"),
  ussdHostKeys: Yup.string().required("required"),
  vas: Yup.string().required("required"),
  currency: Yup.string().required("required"),
  cardType: Yup.string().required("required"),
  tmsPay: Yup.string().required("required"),
  remarks: Yup.string().required("required"),
});

const brands = [
  {
    name: "Background",
    value: "1",
  },
  {
    name: "Reciept",
    value: "2",
  },
];

const models = [
  {
    name: "PAX-A920",
    value: 1,
  },
  {
    name: "PAX-A920",
    value: 2,
  },
];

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

const AddProfile = ({ editable = false }) => {
  const formik = useFormik({
    initialValues: {
        name: "",
        banks: "",
        communications: "",
        reciept: "",
        recieptLogo: "",
        backgroundLogo: "",
        callHome: "",
        emvHost: "",
        ussdHost: "",
        emvHostKeys: "",
        ussdHostKeys: "",
        vas: "",
        currency: "",
        cardType: "",
        tmsPay: "",
        remarks: ""
    },
    onSubmit: (values) => {},
    validationSchema,
  });

  return (
    <>
      <StyledModalHeader>
        <ImageIcon />
        <h3>{editable ? "Edit Profile" : "Add Profile"}</h3>
      </StyledModalHeader>

      <FormikProvider value={formik}>
        <StyledFormBody>
          <Field
            name="name"
            type="text"
            as={CustomFormInput}
            label=" Name"
          />
          <Field
            name="banks"
            type="text"
            as={CustomFormInput}
            label="Banks"
          />
          <Field
            name="communications"
            type="text"
            as={CustomFormInput}
            label="Communications"
          />
          <Field
            name="reciept"
            type="text"
            as={CustomFormInput}
            label="Reciept"
          />
          <Field
            name="recieptLogo"
            type="text"
            as={CustomFormInput}
            label="Reciept Logo"
          />
           <Field
            name="backgroundLogo"
            type="text"
            as={CustomFormInput}
            label="Background Logo"
          />
           <Field
            name="callHome"
            type="text"
            as={CustomFormInput}
            label="Call Home"
          />
           <Field
            name="emvHost"
            type="text"
            as={CustomFormInput}
            label="EMV Host"
          />
           <Field
            name="ussdHost"
            type="text"
            as={CustomFormInput}
            label="USSD Host"
          />
           <Field
            name="emvHostHeys"
            type="text"
            as={CustomFormInput}
            label="Emv Host Keys"
          />
           <Field
            name="ussdHostHeys"
            type="text"
            as={CustomFormInput}
            label="USSD Host keys"
          />
           <Field
            name="vas"
            type="text"
            as={CustomFormInput}
            label="VAS"
          />
          <Field
            name="currency"
            type="text"
            as={CustomFormInput}
            label="Currency"
          />
           <Field
            name="cardType"
            type="text"
            as={CustomFormInput}
            label="Card Type"
          />
          <Field
            name="tmsPay"
            type="text"
            as={CustomFormInput}
            label="TMS PAY"
          />
          <Field
            name="remarks"
            type="text"
            as={CustomFormInput}
            label="Remarks"
          />
        </StyledFormBody>
        <StyledButtonWrapper>
          <CustomButton color={"primary"} text={"Submit"} />
        </StyledButtonWrapper>
      </FormikProvider>
    </>
  );
};

export default AddProfile;
