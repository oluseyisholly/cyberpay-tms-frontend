import { MenuItem, styled } from "@mui/material";
import { Field, FormikProvider, useFormik } from "formik";
import * as Yup from "yup";
import React from "react";
import ImageIcon from "@mui/icons-material/Image";
import CustomFormInput from "app/components/CustomInput";
import { StyledModalHeader } from "app/views/styles";
import {
  CREATEMERCHANTS,
  EDITMERCHANTS,
  NAMEENQUIRY,
} from "app/auth/Constants";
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
import naijaStates from "naija-state-local-government";
import CustomSelectInput from "app/components/CustomSelectInput";
import RadioInput from "app/components/RadioInput";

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

const validationSchemaObject = {
  fullname: Yup.string().required("Full Name is required"),
  username: Yup.string().required("User Name is required"),
  email: Yup.string()
    .email("invalid email address")
    .required("Email is required"),
  instant_settlement: Yup.string().required("required"),
  merchantid: Yup.string()
    .required("Merchant ID is required")
    .length(15, "Merchant Id must be exactly 15 characters"),
  // nin: Yup.string().length(11, "NIN must be exactly 11 characters"),
  phonenumber: Yup.string()
    .required("Phone Number is required")
    .matches(/^0\d{10}$/, "Invalid phone number"),
};

const validationSchemaObject1 = {
  ...validationSchemaObject,
  bankaccountnumber: Yup.string().length(
    10,
    "Account Number must be exactly 10 digits"
  ),
  bankaccountname: Yup.string().required("Account Name is required"),
};

const AddMerchant = ({
  onClose,
  handleGetAllMerchant,
  editable = false,
  merchantData,
  banks = [],
}) => {
  const [loading, setLoading] = useState(false); // State for loading status
  const [nameEnquiryLoading, setNameEnquiryLoading] = useState(false); // State for loading status
  const [isInstantSettlement, setIsInstantSettlement] = useState(false); // State for loading status
  const [nameEnquiryError, setNameEnquiryError] = useState(null);

  const validationSchema = Yup.object().shape(
    isInstantSettlement ? validationSchemaObject1 : validationSchemaObject
  );

  const handleSubmit = async (values, { setSubmitting }) => {
    let _values = {
      ...values,
      instant_settlement: values.instant_settlement === verifyData.true,
    };

    setLoading(true); // Set loading state to true when API call starts
    try {
      const instance = apiCall({ useFormData: false });

      if (editable) {
        const response = await instance.patch(
          `${EDITMERCHANTS}${merchantData.id}`,
          _values
        );
        showToastSuccess(
          response.data.message || "Merchant Edited successfully"
        );
        handleGetAllMerchant();
        onClose();
      } else {
        const response = await instance.post(CREATEMERCHANTS, _values);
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

  const handleNameEnquiry = async (accountNumber) => {
    try {
      setNameEnquiryLoading(true);
      setNameEnquiryError(null); // clear previous error

      const payload = {
        accountNumber,
        bankCode: formik?.values?.bankcode,
      };

      const instance = apiCall({ useFormData: false });
      const response = await instance.post(NAMEENQUIRY, payload);

      formik.setFieldValue("bankaccountname", response?.data?.data);
    } catch (error) {
      setNameEnquiryError("Unable to fetch account name. Please try again.");
      formik.setFieldError("bankaccountname", "Error Fetching Account Name");
      formik.setFieldTouched("bankaccountname", true, false);
      formik.setFieldValue("bankaccountname", "");
    } finally {
      setNameEnquiryLoading(false);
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
      businesstype: "",
      instant_settlement: "",
      bankname: "",
      bankaccountnumber: "",
      bankaccountname: "",
      bankcode: "",
      nin: "",
      bvn: "",
      cac: "",
    },
    onSubmit: handleSubmit,
    validationSchema,
  });

  const states = naijaStates.states();
  const lgas = formik.values?.state
    ? (naijaStates?.lgas(formik?.values?.state) || { lgas: [] })?.lgas
    : [];

  const lgaOptions = lgas.map((item, index) => (
    <MenuItem key={index} value={item}>
      {item}
    </MenuItem>
  ));

  // const bankOptions = banks.map((item) => (
  //   <MenuItem key={item.code} value={item.code}>
  //     {item.name}
  //   </MenuItem>
  // ));

  const stateOptions = states.map((item, index) => (
    <MenuItem key={index} value={item}>
      {item}
    </MenuItem>
  ));

  const bankOptionsArray = banks.map((bank) => ({
    label: bank.name,
    value: bank.code,
  }));

  const handleLgaChange = (event) => {
    formik.setFieldValue("lga", event.target.value);
  };

  const handleInstantSettlementChange = (event) => {
    formik.setFieldValue("instant_settlement", event.target.value);
    setIsInstantSettlement(
      event.target.value === verifyData.true ? true : false
    );
  };

  const handleAccountNumberChange = async (event) => {
    if (Number(event.target.value.length) <= 10) {
      formik.setFieldValue("bankaccountnumber", event.target.value);
    }
    if (Number(event.target.value.length) === 10) {
      await handleNameEnquiry(event.target.value);
    }
  };

  const handleStateChange = (event) => {
    formik.setFieldValue("state", event.target.value);
  };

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
            name="merchantid"
            type="text"
            as={CustomFormInput}
            label="Merchant Id"
          />
          <Field
            name="phonenumber"
            type="text"
            as={CustomFormInput}
            label="Phone Number"
            inputProps={{ maxLength: 11 }}
          />
          <Field
            name="dob"
            type="date"
            as={CustomFormInput}
            label="Date Of Birth"
            asterisk={false}
          />
          <Field
            name="address"
            type="text"
            as={CustomFormInput}
            label="Address"
            asterisk={false}
          />
          <Field
            name="state"
            type="text"
            as={CustomSelectInput}
            label="State"
            options={stateOptions}
            onChange={handleStateChange}
            asterisk={false}
          />
          <Field
            name="lga"
            type="text"
            as={CustomSelectInput}
            options={lgaOptions}
            onChange={handleLgaChange}
            disabled={!formik.values.state}
            asterisk={false}
            label="LGA"
          />

          <Field
            name="city"
            type="text"
            as={CustomFormInput}
            label="City"
            asterisk={false}
          />

          <Field
            name="businesstype"
            type="text"
            as={CustomFormInput}
            label="Business Type"
            asterisk={false}
          />

          {/* <Field
            name="nin"
            type="text"
            as={CustomFormInput}
            label="NIN"
            asterisk={false}
          />
          <Field
            name="bvn"
            type="text"
            as={CustomFormInput}
            label="BVN"
            asterisk={false}
          /> */}
          {/* <Field
            name="cac"
            type="text"
            as={CustomFormInput}
            label="CAC Number"
            asterisk={false}
          /> */}
          <Field
            name="instant_settlement"
            type="text"
            as={RadioInput}
            onChange={handleInstantSettlementChange}
            disabled={editable}
            label="Instant Settlement Merchant?"
          />

          {formik.values.instant_settlement === verifyData.true &&
            editable === false && (
              <>
                <Field
                  name="bankcode"
                  type="text"
                  as={CustomSelectInput}
                  options={bankOptionsArray}
                  searchable={true}
                  label="Bank"
                  asterisk={false}
                  onChange={(value) => formik.setFieldValue("bankcode", value)} // ✅ add this
                />
                <Field
                  name="bankaccountnumber"
                  type="text"
                  as={CustomFormInput}
                  onChange={handleAccountNumberChange}
                  label="Account Number"
                  asterisk={false}
                  disabled={!!!formik.values.bankcode}
                  inputProps={{ maxLength: 10 }}
                />
                <Field
                  name="bankaccountname"
                  type="text"
                  as={CustomFormInput}
                  label={
                    nameEnquiryLoading
                      ? "Fetching Account Name..."
                      : nameEnquiryError
                      ? "Account Name (Error)"
                      : "Account Name"
                  }
                  asterisk={false}
                  disabled={true}
                  error={!!nameEnquiryError}
                  helperText={nameEnquiryError}
                />
              </>
            )}
        </StyledFormBody>

        <StyledButtonWrapper>
          <LoadingButton
            type="submit"
            color="primary"
            loading={loading}
            variant="contained"
            sx={{ my: 2 }}
            onClick={formik.handleSubmit}
            disabled={
              (loading || merchantData?.status !== verifyData?.rejected) &&
              editable
            }
          >
            Submit
          </LoadingButton>
        </StyledButtonWrapper>
      </FormikProvider>
    </>
  );
};

export default AddMerchant;
