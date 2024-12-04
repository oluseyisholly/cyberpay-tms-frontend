import { Icon, MenuItem, styled } from "@mui/material";
import { Field, FormikProvider, useFormik } from "formik";
import * as Yup from "yup";
import React from "react";
import ImageIcon from "@mui/icons-material/Image";
import CustomFormInput from "app/components/CustomInput";
import CustomButton from "app/components/Button";
import { StyledModalHeader } from "app/views/styles";
import CustomSelectInput from "app/components/CustomSelectInput";
import { CREATEMERCHANTS, EDITMERCHANTS } from "app/auth/Constants";
import apiCall from "app/utils/apiCall";
import {
  showToastError,
  showToastSuccess,
} from "app/components/Toast/ToastNotification";
import { useState } from "react";
import { LoadingButton } from "@mui/lab";
import { errorResolver } from "app/utils/utils";
import { useEffect } from "react";
import { verifyData } from "app/utils/constant";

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
  fullname: Yup.string().required("Full Name is required"),
  username: Yup.string().required("User Name is required"),
  email: Yup.string().required("Email is required"),
  phonenumber: Yup.string()
    .matches(/^[+]?[0-9\s-]{10,15}$/, "Phone number is not valid")
    .required("Phone Number is required"),
  dob: Yup.string().required("Date of Birth is required"),
  address: Yup.string().required("Address is required"),
  lga: Yup.string().required("LGA is required"),
  state: Yup.string().required("State is required"),
  city: Yup.string().required("City is required"),
  businessaddress: Yup.string().required("Business Address is required"),
  bankname: Yup.string().required("bankname is required"),
  businesstype: Yup.string().required("Business Type is required"),
  businessname: Yup.string().required("Business Name is required"),
  bankaccountnumber: Yup.string().required("Bank Account Number is required"),
  bankcode: Yup.string().required("Bank Code is required"),
  nin: Yup.string().required("NIN is required"),
  bvn: Yup.string().required("BVN is required"),
  cac: Yup.string().required("CAC Number is required"),
  merchantid: Yup.string().required("Merchant ID is required"),
});

const AddMerchant = ({
  onClose,
  handleGetAllMerchant,
  editable = false,
  merchantData,
}) => {
  const [loading, setLoading] = useState(false); // State for loading status

  const handleSubmit = async (values, { setSubmitting }) => {
    setLoading(true); // Set loading state to true when API call starts
    try {
      const instance = apiCall({ useFormData: false });

      if (editable) {
        const response = await instance.patch(`${EDITMERCHANTS}${merchantData.id}` , values);
        showToastSuccess(
          response.data.message || "Merchant Edited successfully"
        );
        handleGetAllMerchant();
        onClose();
      } else {
        const response = await instance.post(CREATEMERCHANTS, values);
        showToastSuccess(
          response.data.message || "Merchant created successfully"
        );
        handleGetAllMerchant();
        onClose();
      }
    } catch (error) {
      // const errorMessage = error?.response?.data?.message || "Operation failed";
      showToastError(errorResolver(error));
    } finally {
      setLoading(false); // Reset loading state
      setSubmitting(false); // Reset form submitting state
    }
  };

  useEffect(() => {
    if (editable && merchantData) {
      formik.setValues({ ...merchantData });
    }
  }, [editable, merchantData]);

  const formik = useFormik({
    initialValues: {
      merchantid: "",
      username: "",
      fullname: "",
      email: "",
      phonenumber: "",
      dob: "",
      address: "",
      state: "",
      lga: "",
      city: "",
      businessaddress: "",
      businesstype: "",
      businessname: "",
      bankname: "",
      bankaccountnumber: "",
      bankcode: "",
      nin: "",
      bvn: "",
      cac: "",
    },
    onSubmit: handleSubmit,
    validationSchema,
  });

  return (
    <>
      <StyledModalHeader>
        <ImageIcon />
        <h3>{editable ? "Edit" : "Add"} Merchant</h3>
      </StyledModalHeader>

      <FormikProvider value={formik}>
        <StyledFormBody>
          <Field
            name="fullname"
            type="text"
            as={CustomFormInput}
            label="Full Name"
          />
          <Field
            name="username"
            type="text"
            as={CustomFormInput}
            label="User Name"
            disabled={editable}
          />
          <Field
            name="email"
            type="text"
            as={CustomFormInput}
            label="Email Address"
            disabled={editable}
          />
          <Field
            name="phonenumber"
            type="text"
            as={CustomFormInput}
            label="Phone Number"
          />
          <Field
            name="dob"
            type="date"
            as={CustomFormInput}
            label="Date Of Birth"
          />
          <Field
            name="address"
            type="text"
            as={CustomFormInput}
            label="Address"
          />
          <Field name="lga" type="text" as={CustomFormInput} label="LGA" />
          <Field name="state" type="text" as={CustomFormInput} label="State" />
          <Field name="city" type="text" as={CustomFormInput} label="City" />
          <Field
            name="businessaddress"
            type="text"
            as={CustomFormInput}
            label="Business Address"
          />
          <Field
            name="businesstype"
            type="text"
            as={CustomFormInput}
            label="Business Type"
          />
          <Field
            name="businessname"
            type="text"
            as={CustomFormInput}
            label="Business Name"
          />
          <Field
            name="bankaccountnumber"
            type="text"
            as={CustomFormInput}
            label="Bank Account Number"
          />
          <Field
            name="bankname"
            type="text"
            as={CustomFormInput}
            label="Bank Name"
          />
          <Field
            name="bankcode"
            type="text"
            as={CustomFormInput}
            label="Bank Code"
          />
          <Field name="nin" type="text" as={CustomFormInput} label="NIN" />
          <Field name="bvn" type="text" as={CustomFormInput} label="BVN" />
          <Field
            name="cac"
            type="text"
            as={CustomFormInput}
            label="CAC Number"
          />
          <Field
            name="merchantid"
            type="text"
            as={CustomFormInput}
            label="Merchant Id Number"
          />
        </StyledFormBody>

        <StyledButtonWrapper>
          <LoadingButton
            type="submit"
            color="primary"
            loading={loading}
            variant="contained"
            sx={{ my: 2 }}
            onClick={formik.handleSubmit}
            disabled = {  ((loading || merchantData?.status !== verifyData?.rejected) && editable)}
          >
            Submit
          </LoadingButton>
        </StyledButtonWrapper>
      </FormikProvider>
    </>
  );
};

export default AddMerchant;
