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
  printBarCode: Yup.string().required(" required"),
  printLogo: Yup.string().required("required"),
  saveForReprint: Yup.string().required("required"),
  footerText: Yup.string().required("required"),
  customerCopyLabel: Yup.string().required("required"),
  mechantCopyLabel: Yup.string().required("required"),
  footNoteLabel: Yup.string().required("required"),
  fontSize: Yup.string().required("required"),
  headerFontSize: Yup.string().required("required"),
  amountFontSize: Yup.string().required("required"),
  merchantCopyNumber: Yup.string().required("required"),
  clientCopyNumber: Yup.string().required("required"),
  headerValue: Yup.string().required("required"),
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

const AddReciept = ({ editable = false }) => {
  const formik = useFormik({
    initialValues: {
      name: "",
      printBarCode: "",
      printLogo: "",
      saveForReprint: "",
      footerText: "",
      customerCopyLabel: "",
      mechantCopyLabel: "",
      footNoteLabel: "",
      fontSize: "",
      headerFontSize: "",
      amountFontSize: "",
      merchantCopyNumber: "",
      clientCopyNumber: "",
      headerValue: "",
    },
    onSubmit: (values) => {},
    validationSchema,
  });

  return (
    <>
      <StyledModalHeader>
        <ImageIcon />
        <h3>{editable ? "Edit Reciept" : "Add Reciept"}</h3>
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
            name="printBarCode"
            type="text"
            as={CustomFormInput}
            label="Print Bar Code"
          />
          <Field
            name="printLogo"
            type="text"
            as={CustomFormInput}
            label="Print Logo"
          />
          <Field
            name="saveForReprint"
            type="text"
            as={CustomFormInput}
            label="Save For Reprint"
          />
          <Field
            name="footerText"
            type="text"
            as={CustomFormInput}
            label="Footer Text"
          />
           <Field
            name="customerCopyLabel"
            type="text"
            as={CustomFormInput}
            label="Customer Copy Label"
          />
           <Field
            name="merchantCopyLevel"
            type="text"
            as={CustomFormInput}
            label="Merchant Copy Label"
          />
           <Field
            name="footNoteLabel"
            type="text"
            as={CustomFormInput}
            label="Foot Note Label"
          />
           <Field
            name="fontSize"
            type="text"
            as={CustomFormInput}
            label="Font Size"
          />
           <Field
            name="headerFontSize"
            type="text"
            as={CustomFormInput}
            label="Header Font Size"
          />
           <Field
            name="amountFontSize"
            type="text"
            as={CustomFormInput}
            label="Amount Font Size"
          />
           <Field
            name="printMerchantCopyNumber"
            type="text"
            as={CustomFormInput}
            label="Print Merchant Copy Number"
          />
          <Field
            name="printClientCopyNumber"
            type="text"
            as={CustomFormInput}
            label="Print Client Copy Number"
          />
           <Field
            name="headerValue"
            type="text"
            as={CustomFormInput}
            label="Header Value"
          />
        </StyledFormBody>
        <StyledButtonWrapper>
          <CustomButton color={"primary"} text={"Submit"} />
        </StyledButtonWrapper>
      </FormikProvider>
    </>
  );
};

export default AddReciept;
