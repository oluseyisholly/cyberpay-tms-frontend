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
  destinationIp: Yup.string().required(" required"),
  destinationPort: Yup.string().required("required"),
  url: Yup.string().required(" required"),
  protocol: Yup.string().required("required"),
  merchantName: Yup.string().required(" required"),
  merchantId: Yup.string().required("required"),
  bankCode: Yup.string().required("required"),
  bankName: Yup.string().required("required"),
  acquire: Yup.string().required("required"),
  remarks: Yup.string().required("required"),
});

const protocol = [
  {
    name: "Http",
    code: "059",
  },
  {
    name: "Https",
    code: "050",
  },
];

const acquire = [
    {
      name: "NA",
      code: "059",
    },
  ];

const protocolOptions = protocol.map((item) => (
  <MenuItem key={item?.code} value={item?.name}>
    {item?.name}
  </MenuItem>
));

const acquireOptions = acquire.map((item) => (
    <MenuItem key={item?.code} value={item?.name}>
      {item?.name}
    </MenuItem>
  ));

const AddBroadCast = ({ editable = false }) => {
  const formik = useFormik({
    initialValues: {
      destinationIp: "",
      destinationPort: "",
      url: "",
      protocol: "",
      merchantName: "",
      merchantId: "",
      bankName: "",
      bankCode: "",
      acquires: "",
      remarks: "",
    },
    onSubmit: (values) => {},
    validationSchema,
  });

  return (
    <>
      <StyledModalHeader>
        <AccountBalanceIcon />
        <h3>{editable ? "Edit BroadCast" : "Add BroadCast"}</h3>
      </StyledModalHeader>

      <FormikProvider value={formik}>
        <StyledFormBody>
          <Field name="destinationIp" type="text" as={CustomFormInput} label="Destination Ip" />
          <Field name="destinationPort" type="text" as={CustomFormInput} label="Destination Port" />
          <Field name="url" type="text" as={CustomFormInput} label="URL" />
          <Field
            name="protocol"
            type="text"
            as={CustomSelectInput}
            label="Protocol"
            options={protocolOptions}
          />
          <Field
            name="merchantName"
            type="text"
            as={CustomFormInput}
            label="Merchant Name"
          />
          <Field
            name="merchantId"
            type="text"
            as={CustomFormInput}
            label="Merchant Id"
          />
           <Field
            name="bankName"
            type="text"
            as={CustomFormInput}
            label="Count"
          />
           <Field
            name="bankCode"
            type="text"
            as={CustomFormInput}
            label="Bank Code"
          />
           <Field
            name="acquires"
            type="text"
            as={CustomSelectInput}
            label="Acquires"
            options={acquireOptions}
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

export default AddBroadCast;
