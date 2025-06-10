import { styled } from "@mui/material";
import { Field, FormikProvider, useFormik } from "formik";
import * as Yup from "yup";
import React, { useState } from "react";
import TerminalIcon from "@mui/icons-material/Terminal";
import CustomFormInput from "app/components/CustomInput";
import { StyledModalHeader } from "app/views/styles";
import apiCall from "app/utils/apiCall";
import {
  showToastError,
  showToastSuccess,
} from "app/components/Toast/ToastNotification";
import { CREATETERMINAL, EDITTERMINAL } from "app/auth/Constants";
import { useEffect } from "react";
import { LoadingButton } from "@mui/lab";
import CustomSelectInput from "app/components/CustomSelectInput";
import { mapOptions } from "app/utils/utils";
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
  merchantpin: Yup.string().required(" required"),
  tid: Yup.string().required(" required"),
  mid: Yup.string().required("required"),
  serialnumber: Yup.string().required("required"),
  profileid: Yup.string().required(" required"),
  profilename: Yup.string().required(" required"),
  maxamount: Yup.string().required(" required"),
  merchantname: Yup.string().required("required"),
  merchantaddress: Yup.string().required("required"),
  adminpin: Yup.string().required("required"),
  ownerusername: Yup.string().required("required"),
  contactname: Yup.string().required("required"),
  contactphone: Yup.string().required("required"),
  email: Yup.string().required("required"),
  country: Yup.string().required("required"),
  countrycode: Yup.string().required("required"),
  lga: Yup.string().required("required"),
  appname: Yup.string().required("required"),
  dialogheading: Yup.string().required("required"),
  changepin: Yup.string().required("required"),
  wtsupersuper: Yup.string(),
  wdsharess: Yup.string(),
  enableqrcode: Yup.string(),
  enablepwtransfer: Yup.string(),
});

const AddTerminal = ({
  editable = false,
  TerminalData,
  onClose,
  profile,
  handleTableRefresh,
}) => {
  const [loading, setLoading] = useState(false);

  const yesOrNo = [
    {
      name: "Yes",
      value: "true",
    },
    {
      name: "No",
      value: "false",
    },
  ];

  const profileOptions = mapOptions(profile, "name", "id");
  const yesOrNoOptions = mapOptions(yesOrNo, "name", "value");

  const handleSubmit = async (values, { setSubmitting }) => {
    setLoading(true);
    try {
      const instance = apiCall({ useFormData: false });
      let response;
      if (editable) {
        response = await instance.patch(
          `${EDITTERMINAL}${TerminalData.id}`,
          values
        );
        showToastSuccess(response.data.message || "Host updated successfully");
        handleTableRefresh();
        onClose();
      } else {
        response = await instance.post(CREATETERMINAL, values);
        showToastSuccess(
          response.data.message || "Terminal created successfully"
        );
        handleTableRefresh();
        onClose();
      }
    } catch (error) {
      const errorMessage = error?.response?.data?.message || "Operation failed";
      showToastError(errorMessage);
    } finally {
      setLoading(false);
      setSubmitting(false);
    }
  };
  const formik = useFormik({
    initialValues: {
      merchantpin: "",
      tid: "",
      mid: "",
      serialnumber: "",
      profileid: "",
      percentagerule: "",
      profilename: "",
      maxamount: "",
      merchantname: "",
      merchantaddress: "",
      adminpin: "",
      ownerusername: "",
      contactname: "",
      contactphone: "",
      email: "",
      country: "",
      countrycode: "",

      ptsp: "",
      lga: "",
      appname: "",
      dialogheading: "",
      changepin: "",
      bankname: "",
      bankusername: "",
      simserial: "",
      simnumber: "",
      sanefnumber: "",
      hostswitchamount: "",
      msc: "",
      mcc: "",
      iswtid: "",
      iswmid: "",
      bills: "",
      percentagerule: "",
      tmsfeerule: "",
      superagentfeerule: "",
      wtsupersuper: "",
      wdcapped: "",
      wdsharesa: "",
      wdsharess: "",
      tmstransferrule: "",
      superagenttransferrule: "",
      cttms: "",
      ctsuperagent: "",
      ctsupersuperagent: "",
      integrationkey: "",
      enableqrcode: "",
      enablepwtransfer: "",
    },
    onSubmit: handleSubmit,
    validationSchema,
  });
  useEffect(() => {
    if (editable && TerminalData) {
      formik.setValues({
        merchantpin: TerminalData.merchantpin,
        tid: TerminalData.tid,
        mid: TerminalData.mid,
        serialnumber: TerminalData.serialnumber,
        profileid: TerminalData.profileid,
        profilename: TerminalData.profilename,
        maxamount: TerminalData.maxamount,
        merchantname: TerminalData.merchantname,
        merchantaddress: TerminalData.merchantaddress,
        adminpin: TerminalData.adminpin,
        ownerusername: TerminalData.ownerusername,
        contactname: TerminalData.contactname,
        contactphone: TerminalData.contactphone,
        email: TerminalData.email,
        country: TerminalData.country,
        countrycode: TerminalData.countrycode,
        lga: TerminalData.lga,
        appname: TerminalData.appname,
        dialogheading: TerminalData.dialogheading,
        terminalmodel: TerminalData.terminalmodel,
        terminalmanufacturer: TerminalData.terminalmanufacturer,
        initapplicationversion: TerminalData.initapplicationversion,
        changepin: TerminalData.changepin,
        sanefnumber: TerminalData.sanefnumber,
        wtsupersuper: TerminalData.wtsupersuper,
        wdsharess: TerminalData.wdsharess,
        enableqrcode: TerminalData.enableqrcode,
        enablepwtransfer: TerminalData.enablepwtransfer,
      });
    }
  }, [editable, TerminalData]);

  useEffect(() => {
    if (!formik.values.profileid) return;
    const result = profile.find((item) => item?.id == formik.values?.profileid);
    formik.setFieldValue("profilename", result?.name);
  }, [formik.values.profileid]);
  return (
    <>
      <StyledModalHeader>
        <TerminalIcon />
        <h3>{editable ? "Edit Terminal" : "Add  Terminal"}</h3>
      </StyledModalHeader>

      <FormikProvider value={formik}>
        <StyledFormBody>
          <Field
            name="tid"
            type="text"
            as={CustomFormInput}
            label="Terminal ID"
            disabled={editable}
          />
          <Field
            name="mid"
            type="text"
            as={CustomFormInput}
            label="Merchant ID"
            disabled={editable}
          />
          <Field
            name="serialnumber"
            type="text"
            as={CustomFormInput}
            label="Serial Number"
            disabled={editable}
          />
          <Field
            name="profileid"
            type="text"
            as={CustomSelectInput}
            label="Profile Name"
            options={profileOptions}
          />
          <Field
            name="maxamount"
            type="text"
            as={CustomFormInput}
            label="Max. Amount"
          />
          <Field
            name="merchantname"
            type="text"
            as={CustomFormInput}
            label="Merchant Name"
          />
          <Field
            name="merchantaddress"
            type="text"
            as={CustomFormInput}
            label="Merchant Address"
          />
          <Field
            name="merchantpin"
            type="text"
            as={CustomFormInput}
            label="Merchant Pin"
          />
          <Field
            name="changepin"
            type="text"
            label="Change Pin"
            as={CustomSelectInput}
            options={yesOrNoOptions}
          />
          <Field
            name="adminpin"
            type="text"
            as={CustomFormInput}
            label="Admin. Pin"
          />
          <Field
            name="ownerusername"
            type="text"
            as={CustomFormInput}
            label="Owner Username"
          />
          <Field
            name="contactname"
            type="text"
            as={CustomFormInput}
            label="Contact Name"
          />
          <Field
            name="contactphone"
            type="text"
            as={CustomFormInput}
            label="Contact Phone"
          />
          <Field name="email" type="email" as={CustomFormInput} label="Email" />
          {/* <Field
            name="superagent"
            type="text"
            as={CustomFormInput}
            label="Super Agent"
          /> */}
          <Field
            name="country"
            type="text"
            as={CustomFormInput}
            label="Country"
          />
          <Field
            name="countrycode"
            type="text"
            as={CustomFormInput}
            label="Country Code"
          />
          <Field name="lga" type="text" as={CustomFormInput} label="LGA" />
          <Field
            name="appname"
            type="text"
            as={CustomFormInput}
            label="App Name"
          />
          <Field
            name="dialogheading"
            type="text"
            as={CustomFormInput}
            label="Dialog Heading"
          />
          <Field
            name="wtsupersuper"
            type="text"
            as={CustomFormInput}
            label="Merchant Name"
          />

          <Field
            name="wdsharess"
            type="text"
            as={CustomFormInput}
            label="WD Shares"
          />

          <Field
            name="enableqrcode"
            type="text"
            label="Enable QR Code"
            as={CustomSelectInput}
            options={yesOrNoOptions}
          />
          <Field
            name="enablepwtransfer"
            type="text"
            label="Enable Transfer"
            as={CustomSelectInput}
            options={yesOrNoOptions}
          />
        </StyledFormBody>
        <StyledButtonWrapper>
          <LoadingButton
            type="submit"
            color="primary"
            loading={loading}
            variant="contained"
            sx={{ my: 2 }}
            onClick={() => formik.handleSubmit()}
            disabled={loading}
          >
            Submit
          </LoadingButton>
        </StyledButtonWrapper>
      </FormikProvider>
    </>
  );
};

export default AddTerminal;
