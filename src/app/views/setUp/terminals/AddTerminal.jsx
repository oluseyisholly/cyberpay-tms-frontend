import { styled } from "@mui/material";
import { Field, FormikProvider, useFormik } from "formik";
import * as Yup from "yup";
import React, {useState} from "react";
import TerminalIcon from '@mui/icons-material/Terminal';
import CustomFormInput from "app/components/CustomInput";
import { StyledModalHeader } from "app/views/styles";
import apiCall from "app/utils/apiCall";
import { showToastError, showToastSuccess } from "app/components/Toast/ToastNotification";
import { CREATETERMINAL, EDITTERMINAL } from "app/auth/Constants";
import { useEffect } from "react";
import { LoadingButton } from "@mui/lab";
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
  merchantname:Yup.string().required("required"),
  merchantaddress: Yup.string().required("required"),
  adminpin: Yup.string().required("required"),
  ownerusername: Yup.string().required("required"),
  contactname: Yup.string().required("required"),
  contactphone: Yup.string().required("required"),
  email: Yup.string().required("required"),
  superagent: Yup.string().required("required"),
  country: Yup.string().required("required"),
  countrycode: Yup.string().required("required"),
  ptsp: Yup.string().required("required"),
  lga: Yup.string().required("required"),
  appname: Yup.string().required("required"),
  dialogheading: Yup.string().required("required"),
  terminalmodel: Yup.string().required("required"),
  terminalmanufacturer: Yup.string().required("required"),
  initapplicationversion: Yup.string().required("required"),
  changepin: Yup.string().required("required"),
  bankname: Yup.string().required("required"),
  bankusername: Yup.string().required("required"),
  simserial: Yup.string().required("required"),
  simnumber: Yup.string().required("required"),
  sanefnumber: Yup.string().required("required"),
  hostswitchamount: Yup.string().required("required"),
  msc: Yup.string().required("required"),
  mcc: Yup.string().required("required"),
  iswtid: Yup.string().required("required"),
  iswmid: Yup.string().required("required"),
  bills: Yup.string().required("required"),
  percentagerule: Yup.string().required("required"),
  tmsfeerule: Yup.string().required("required"),
  superagentfeerule: Yup.string().required("required"),
  wtsupersuper: Yup.string().required("required"),
  wdcapped: Yup.string().required("required"),
  wdsharesa: Yup.string().required("required"),
  wdsharess: Yup.string().required("required"),
  tmstransferrule: Yup.string().required("required"),
  superagenttransferrule: Yup.string().required("required"),
  cttms: Yup.string().required("required"),
  ctsuperagent: Yup.string().required("required"),
  ctsupersuperagent: Yup.string().required("required"),
  integrationkey: Yup.string().required("required"),
  enableqrcode: Yup.string().required("required"),
  enablepwtransfer: Yup.string().required("required"),
  
});




const AddTerminal = ({ editable = false, TerminalData, onClose }) => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values, { setSubmitting }) => {
    setLoading(true); 
    try {
      const instance = apiCall({ useFormData: false });
      let response;
      if (editable) {
        response = await instance.patch(`${EDITTERMINAL}${TerminalData.id}`, values); 
        showToastSuccess(response.data.message || "Host updated successfully");
        onClose();
      } else {
        response = await instance.post(CREATETERMINAL, values);
        showToastSuccess(response.data.message || "Terminal created successfully");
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
  mid:"",
  serialnumber: "",
  profileid: "",
  profilename: "",
  maxamount: "",
  merchantname:"",
  merchantaddress: "",
  adminpin: "",
  ownerusername: "",
  contactname: "",
  contactphone: "",
  email: "",
  superagent: "",
  country: "",
  countrycode: "",
   
  ptsp: "",
  lga: "",
  appname: "",
  dialogheading: "",
  terminalmodel: "",
  terminalmanufacturer: "",
  initapplicationversion: "",
  changepin: "",
  bankname: "",
  bankusername: "",
  simserial: "",
  simnumber: "",
  sanefnumber: "",
  hostswitchamount:  "",
  msc:  "",
  mcc:  "",
  iswtid:  "",
  iswmid:  "",
  bills:  "",
  percentagerule:  "",
  tmsfeerule:  "",
  superagentfeerule:  "",
  wtsupersuper:  "",
  wdcapped:  "",
  wdsharesa:  "",
  wdsharess:  "",
  tmstransferrule:  "",
  superagenttransferrule:  "",
  cttms:  "",
  ctsuperagent:  "",
  ctsupersuperagent:  "",
  integrationkey:  "",
  enableqrcode:  "",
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
        mid:TerminalData.mid,
        serialnumber: TerminalData.serialnumber,
        profileid: TerminalData.profileid,
        profilename: TerminalData.profilename,
        maxamount: TerminalData.maxamount,
        merchantname:TerminalData.merchantname,
        merchantaddress: TerminalData.merchantaddress,
        adminpin: TerminalData.adminpin,
        ownerusername: TerminalData.ownerusername,
        contactname: TerminalData.contactname,
        contactphone: TerminalData.contactphone,
        email: TerminalData.email,
        superagent: TerminalData.superagent,
        country: TerminalData.country,
        countrycode: TerminalData.countrycode,
        ptsp: TerminalData.ptsp,
        lga: TerminalData.lga,
        appname: TerminalData.appname,
        dialogheading: TerminalData.dialogheading,
        terminalmodel: TerminalData.terminalmodel,
        terminalmanufacturer: TerminalData.terminalmanufacturer,
        initapplicationversion: TerminalData.initapplicationversion,
        changepin: TerminalData.changepin,
        bankname: TerminalData.bankname,
        bankusername: TerminalData.bankusername,
        simserial: TerminalData.simserial,
        simnumber: TerminalData.simnumber,
        sanefnumber: TerminalData.sanefnumber,
        hostswitchamount:  TerminalData.hostswitchamount,
        msc:  TerminalData.msc,
        mcc:  TerminalData.mcc,
        iswtid:  TerminalData.iswtid,
        iswmid:  TerminalData.iswmid,
        bills:  TerminalData.bills,
        percentagerule:  TerminalData.percentagerule,
        tmsfeerule:  TerminalData.tmsfeerule,
        superagentfeerule:  TerminalData.superagentfeerule,
        wtsupersuper:  TerminalData.wtsupersuper,
        wdcapped:  TerminalData.wdcapped,
        wdsharesa:  TerminalData.wdsharesa,
        wdsharess:  TerminalData.wdsharess,
        tmstransferrule:  TerminalData.tmstransferrule,
        superagenttransferrule:  TerminalData.superagenttransferrule,
        cttms:  TerminalData.cttms,
        ctsuperagent:  TerminalData.ctsuperagent,
        ctsupersuperagent:  TerminalData.ctsupersuperagent,
        integrationkey:  TerminalData.integrationkey,
        enableqrcode:  TerminalData.enableqrcode,
        enablepwtransfer: TerminalData.enablepwtransfer,
       
      });
    }
  }, [editable, TerminalData]);
  return (
    <>
      <StyledModalHeader>
        <TerminalIcon/>
        <h3>{editable ? "Edit Host" : "Add Remote Terminal"}</h3>
      </StyledModalHeader>

      <FormikProvider value={formik}>
        <StyledFormBody>
          <Field
            name="merchantpin"
            type="text"
            as={CustomFormInput}
            label="Merchant Pin"
          />
          <Field
            name="tid"
            type="text"
            as={CustomFormInput}
            label="Terminal ID"
          />
          <Field
            name="mid"
            type="text"
            as={CustomFormInput}
            label="Merchnat ID"
          />
          <Field
            name="serialnumber"
            type="text"
            as={CustomFormInput}
            label="Serial Number"
          />
          <Field
            name="profileid"
            type="text"
            as={CustomFormInput}
            label="Profile ID"
          />
          <Field
            name="profilename"
            type="text"
            as={CustomFormInput}
            label="Profile Name"
          />
          <Field
            name= "maxamount"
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
            <Field
            name="email"
            type="email"
            as={CustomFormInput}
            label="Email"
          />
            <Field
            name="superagent"
            type="text"
            as={CustomFormInput}
            label="Super Agent"
          />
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
          <Field
            name="ptsp"
            type="text"
            as={CustomFormInput}
            label="PTSP"
          />
            <Field
            name="lga"
            type="text"
            as={CustomFormInput}
            label="LGA"
          />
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
            name="terminalmodel"
            type="text"
            as={CustomFormInput}
            label="Terminal Model"
          />
            <Field
            name="terminalmanufacturer"
            type="text"
            as={CustomFormInput}
            label="Terminal Manufacturer"
          />
            <Field
            name="initapplicationversion"
            type="text"
            as={CustomFormInput}
            label="Init Application"
          />
            <Field
            name="changepin"
            type="text"
            as={CustomFormInput}
            label="Change Pin"
          />
            <Field
            name="bankname"
            type="text"
            as={CustomFormInput}
            label="Bank Name"
          />

            <Field
            name="bankusername"
            type="text"
            as={CustomFormInput}
            label="Bank username"
          />
            <Field
            name="simserial"
            type="text"
            as={CustomFormInput}
            label="Sim Serial"
          />
            <Field
            name="simnumber"
            type="text"
            as={CustomFormInput}
            label="Sim Number"
          />
            <Field
            name="sanefnumber"
            type="text"
            as={CustomFormInput}
            label="Sanef Number"
          />
            <Field
            name="hostswitchamount"
            type="text"
            as={CustomFormInput}
            label="Host switch Amout"
          />
            <Field
            name="msc"
            type="text"
            as={CustomFormInput}
            label="Msc"
          />
            <Field
            name="mcc"
            type="text"
            as={CustomFormInput}
            label="Mcc"
          />
            <Field
            name="iswtid"
            type="text"
            as={CustomFormInput}
            label="ISW TID"
          />
            <Field
            name="iswmid"
            type="text"
            as={CustomFormInput}
            label="ISW MID"
          />
            <Field
            name="bills"
            type="text"
            as={CustomFormInput}
            label="Bills"
          />
            <Field
            name="percentagerule"
            type="text"
            as={CustomFormInput}
            label="Percentage Rule"
          />
            <Field
            name="tmsfeerule"
            type="text"
            as={CustomFormInput}
            label="TMS Rule"
          />
            <Field
            name="superagentfeerule"
            type="text"
            as={CustomFormInput}
            label="Super Agent Rule"
          />
            <Field
            name="wtsupersuper"
            type="text"
            as={CustomFormInput}
            label="Merchant Name"
          />
            <Field
            name="wdcapped"
            type="text"
            as={CustomFormInput}
            label="WD Capped"
          />
            <Field
            name="wdsharesa"
            type="text"
            as={CustomFormInput}
            label="WD Share"
          />
            <Field
            name="wdsharess"
            type="text"
            as={CustomFormInput}
            label="WD Shares"
          />
            <Field
            name="tmstransferrule"
            type="text"
            as={CustomFormInput}
            label="TMS Transfer Rule"
          />
            <Field
            name="superagenttransferrule"
            type="text"
            as={CustomFormInput}
            label="Super Agent Transfer Rule"
          />
            <Field
            name="cttms"
            type="text"
            as={CustomFormInput}
            label="CT TMS"
          />
            <Field
            name="ctsuperagent"
            type="text"
            as={CustomFormInput}
            label="CT Super Agent"
          />
          
          <Field
            name="ctsupersuperagent"
            type="text"
            as={CustomFormInput}
            label="CT Super Super Agent"
          />
          <Field
            name="integrationkey"
            type="text"
            as={CustomFormInput}
            label="Integration Key"
          />
          <Field
            name="enableqrcode"
            type="text"
            as={CustomFormInput}
            label="Enable QR Code"
          />
          <Field
            name="enablepwtransfer"
            type="text"
            as={CustomFormInput}
            label="Enable Transfer"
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
