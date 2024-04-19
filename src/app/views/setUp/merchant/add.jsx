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
  fullName: Yup.string().required(" required"),
  userName: Yup.string().required(" required"),
  emailAddress: Yup.string().required("required"),
  phoneNumber: Yup.string().required("required"),
  dob: Yup.string().required("required"),
  address: Yup.string().required("required"),
  lga: Yup.string().required("required"),
  state: Yup.string().required("required"),
  city: Yup.string().required("required"),
  businessAddress: Yup.string().required("required"),
  businessType: Yup.string().required("required"),
  businessName: Yup.string().required("required"),
  bankName: Yup.string().required("required"),
  bankAccountNumber: Yup.string().required("required"),
  bankCode: Yup.string().required("required"),
  nin: Yup.string().required("required"),
  bvn: Yup.string().required("required"),
  cacNumber: Yup.string().required("required"),
  merchantIdNumber: Yup.string().required("required"),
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

const AddMerchant = ({ editable = false }) => {
  const formik = useFormik({
    initialValues: {
        fullName: "",
        userName: "",
        emailAddress: "",
        phoneNumber: "",
        dob: "",
        address: "",
        lga: "",
        state: "",
        city: "",
        businessAddress: "",
        businessType: "",
        businessName: "",
        bankName: "",
        bankAccountNumber: "",
        bankCode: "",
        nin: "",
        bvn: "",
        cacNumber: "",
        merchantIdNumber: "",
    },
    onSubmit: (values) => {},
    validationSchema,
  });

  return (
    <>
      <StyledModalHeader>
        <ImageIcon />
        <h3>{editable ? "Edit Merchant" : "Add Merchant"}</h3>
      </StyledModalHeader>

      <FormikProvider value={formik}>
        <StyledFormBody>
          <Field
            name="fullName"
            type="text"
            as={CustomFormInput}
            label="Full Name"
          />
          <Field
            name="userName"
            type="text"
            as={CustomFormInput}
            label="User Name"
          />
          <Field
            name="emailAddress"
            type="text"
            as={CustomFormInput}
            label="Email Address"
          />
          <Field
            name="phoneNumber"
            type="text"
            as={CustomFormInput}
            label="Phone Number"
          />
          <Field
            name="dob"
            type="text"
            as={CustomFormInput}
            label="Date Of Birth"
          />
           <Field
            name="address"
            type="text"
            as={CustomFormInput}
            label="Address"
          />
           <Field
            name="lga"
            type="text"
            as={CustomFormInput}
            label="LGA"
          />
           <Field
            name="state"
            type="text"
            as={CustomFormInput}
            label="State"
          />
           <Field
            name="city"
            type="text"
            as={CustomFormInput}
            label="cCity"
          />
           <Field
            name="businessAddress"
            type="text"
            as={CustomFormInput}
            label="Business Address"
          />
           <Field
            name="businessType"
            type="text"
            as={CustomFormInput}
            label="Business Type"
          />
           <Field
            name="businessName"
            type="text"
            as={CustomFormInput}
            label="Business Name"
          />
          <Field
            name="bankAccountNumber"
            type="text"
            as={CustomFormInput}
            label="Bank Account Number"
          />
           <Field
            name="bankCode"
            type="text"
            as={CustomFormInput}
            label="Bank Code"
          />
          <Field
            name="nin"
            type="text"
            as={CustomFormInput}
            label="NIN"
          />
          <Field
            name="bvn"
            type="text"
            as={CustomFormInput}
            label="BVN"
          />
           <Field
            name="cacNumber"
            type="text"
            as={CustomFormInput}
            label="CAC Number"
          />
           <Field
            name="maerchantIdNumber"
            type="text"
            as={CustomFormInput}
            label="Merchant Id Number"
          />
        </StyledFormBody>
        <StyledButtonWrapper>
          <CustomButton color={"primary"} text={"Submit"} />
        </StyledButtonWrapper>
      </FormikProvider>
    </>
  );
};

export default AddMerchant;
