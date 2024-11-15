import {MenuItem, styled } from "@mui/material";
import { Field, FormikProvider, useFormik, } from "formik";
import * as Yup from "yup";
import React,{useState,useEffect} from "react";
import ImageIcon from "@mui/icons-material/Image";
import CustomFormInput from "app/components/CustomInput";
import { StyledModalHeader } from "app/views/styles";
import CustomSelectInput from "app/components/CustomSelectInput";
import apiCall from "app/utils/apiCall";
import apiCall2 from "app/utils/apiCall2";
import { showToastError, showToastSuccess } from "app/components/Toast/ToastNotification";
import { CREATEPROFILE, EDITPROFILE, GETCURRENCY } from "app/auth/Constants";
import { LoadingButton } from "@mui/lab";
import { useProfile } from "app/contexts/ProfileContext";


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
  commsid: Yup.string().required(" required"),
  callhomeid: Yup.string().required("required"),
  receiptid: Yup.string().required("required"),
  hostid: Yup.string().required("required"),
  switchkeyid: Yup.string().required("required"),
  currencyid: Yup.string().required("required"),
  bankid: Yup.string().required("required"),
  transactiontypesarray: Yup.string().required("required"),
  hostarray: Yup.string().required("required"),
  remarks: Yup.string().required("required"),
  host2id: Yup.string().required("required"),
  fswitchkeyid: Yup.string().required("required"),
  rlogoid: Yup.string().required("required"),
  blogoid: Yup.string().required("required"),
  vas: Yup.string().required("required"),
  tmspay: Yup.string().required("required"),
  cardschemekeytypes: Yup.string().required("required"),

});


const AddProfile = ({ editable = false, ProfileData, onClose }) => {
  const [loading, setLoading] = useState(false);
  const [currency, setCurrency] = useState([])
  const {bank,Communications,CallHome,receipts,logos, hosts, hostKeys, transactions} = useProfile();

  const GetCurrency = async () => {
    setLoading(true);
    const instance = apiCall2({ useFormData: false });

    try {
        const response = await instance.get(GETCURRENCY);

      const sortedCurrency = response.data.data.sort(
        (a, b) => new Date(b.date_trans) - new Date(a.date_trans)
      );
   

      setCurrency(sortedCurrency);
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to get all Profile";
      showToastError(errorMessage);
    } finally {
      setLoading(false);
    }
  };
  useEffect(()=>{
    GetCurrency();
  },[])
  const currencyOptions = currency.map((option) => (
    <MenuItem key={option.id} value={option.name.toString()}>
      {option.name.toString()}
    </MenuItem>
  ));
  const BankOptions = bank.map((option) => (
    <MenuItem key={option.id} value={option.name.toString()}>
      {option.name.toString()}
    </MenuItem>
  ));
  const CommsOptions = Communications.map((option) => (
    <MenuItem key={option.id} value={option.name.toString()}>
      {option.name.toString()}
    </MenuItem>
  ));
 
     const CallHomeOptions = CallHome.map((option) => (
     <MenuItem key={option.id} value={option.name.toString()}>
      {option.name.toString()}
     </MenuItem>
   ));
   const ReceiptOptions = receipts.map((option) => (
    <MenuItem key={option.id} value={option.name.toString()}>
      {option.name.toString()}
    </MenuItem>
  ));
  const LogoOptions = logos.map((option) => (
    <MenuItem key={option.id} value={option.name.toString()}>
      {option.name.toString()}
    </MenuItem>
  ));
  const HostsOptions = hosts.map((option) => (
    <MenuItem key={option.id} value={option.name.toString()}>
      {option.name.toString()}
    </MenuItem>
  ));
  const HostKeysOptions = hostKeys.map((option) => (
    <MenuItem key={option.id} value={option.name.toString()}>
      {option.name.toString()}
    </MenuItem>
  ));
  const CardTypeOptions = transactions.map((option) => (
    <MenuItem key={option.id} value={option.card_type.toString()}>
      {option.name.toString()}
    </MenuItem>
  ));
  // const CallHomeOptions = CallHome.map((option) => (
  //   <MenuItem key={option.id} value={option.name.toString()}>
  //     {option.name.toString()}
  //   </MenuItem>
  // ));
  // const CallHomeOptions = CallHome.map((option) => (
  //   <MenuItem key={option.id} value={option.name.toString()}>
  //     {option.name.toString()}
  //   </MenuItem>
  // ));
  const handleSubmit = async (values, { setSubmitting }) => {
    setLoading(true); // Set loading state to true when API call starts
    try {
      const instance = apiCall({ useFormData: false });

      let response;
      if (editable) {
        response = await instance.patch(`${EDITPROFILE}${ProfileData.id}`, values); // EDITBANK should be the edit endpoint
        showToastSuccess(response.data.message || "Bank updated successfully");
        onClose();
     
      } else {
        response = await instance.post(CREATEPROFILE, values);
        showToastSuccess(response.data.message || "Bank created successfully");
        onClose();
      }
    } catch (error) {
      const errorMessage = error?.response?.data?.message || "Operation failed";
      showToastError(errorMessage);
    } finally {
      setLoading(false); // Reset loading state
      setSubmitting(false); // Reset form submitting state
    }
  };
  const formik = useFormik({
    initialValues: {
  name: "",
  commsid: "",
  callhomeid: "",
  receiptid: "",
  hostid: "",
  switchkeyid: "",
  currencyid: "",
  bankid: "",
  transactiontypesarray: "",
  hostarray: "",
  remarks: "",
  host2id: "",
  fswitchkeyid: "",
  rlogoid: "",
  blogoid: "",
  vas: "",
  tmspay: "",
  cardschemekeytypes: "",
  
    },
    onSubmit: handleSubmit,
    validationSchema,
  });
  useEffect(() => {
    if (editable && ProfileData) {
      formik.setValues({
        name: ProfileData.name,
        commsid: ProfileData.commsid,
        callhomeid: ProfileData.callhomeid,
        receiptid: ProfileData.receiptid,
        hostid: ProfileData.hostid,
        switchkeyid: ProfileData.switchkeyid,
        currencyid: ProfileData.currencyid,
        bankid: ProfileData.bankid,
        transactiontypesarray: ProfileData.transactiontypesarray,
        hostarray: ProfileData.hostarray,
        remarks: ProfileData.remarks,
        host2id:  ProfileData.host2id,
        fswitchkeyid:  ProfileData.fswitchkeyid,
        rlogoid:  ProfileData.rlogoid,
        blogoid:  ProfileData.blogoid,
        vas:  ProfileData.vas,
        tmspay:  ProfileData.tmspay,
        cardschemekeytypes:  ProfileData.cardschemekeytypes,
      });
    }
  }, [editable, ProfileData]);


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
            name="bankid"
            as={CustomSelectInput}
            options={BankOptions}
            label="Bank"
            value={formik.values.name || ""} 
            onChange={(e) => formik.setFieldValue('bankid', e.target.value)} 
          />
           <Field
            name="commsid"
            as={CustomSelectInput}
            options={CommsOptions}
            label="Comms"
            value={formik.values.name || ""} 
            onChange={(e) => formik.setFieldValue('commsid', e.target.value)} 
          />
           <Field
            name="callhomeid"
            as={CustomSelectInput}
            options={CallHomeOptions}
            label="Call Home"
            value={formik.values.name || ""} 
            onChange={(e) => formik.setFieldValue('callhomeid', e.target.value)} 
          />
          <Field
            name="receiptid"
            as={CustomSelectInput}
            options={ReceiptOptions}
            label="Receipt"
            value={formik.values.name || ""} 
            onChange={(e) => formik.setFieldValue('receiptid', e.target.value)} 
          />
           <Field
            name="hostid"
            as={CustomSelectInput}
            options={HostsOptions}
            label="Receipt"
            value={formik.values.name || ""} 
            onChange={(e) => formik.setFieldValue('hostid', e.target.value)} 
          />
            <Field
            name="hostid"
            as={CustomSelectInput}
            options={HostsOptions}
            label="Receipt"
            value={formik.values.name || ""} 
            onChange={(e) => formik.setFieldValue('hostid', e.target.value)} 
          />
         
         <Field
            name="currencyid"
            as={CustomSelectInput}
            options={currencyOptions}
            label="Currency ID"
            value={formik.values.name || ""} 
            onChange={(e) => formik.setFieldValue('currencyid', e.target.value)} 
          />
        
          <Field
            name="transactiontypesarray"
            type="text"
            as={CustomFormInput}
            label="Transaction type array"
          />
          <Field
            name="hostarray"
            type="text"
            as={CustomFormInput}
            label="Host ID"
          />
          <Field
            name="remarks"
            type="text"
            as={CustomFormInput}
            label="Remarks"
          />
           <Field
            name="host2id"
            type="text"
            as={CustomFormInput}
            label="Host 2 ID"
          /> 
          <Field
          name="fswitchkeyid"
          type="text"
          as={CustomFormInput}
          label=" F Switch key ID"
        />
        <Field
            name="switchkeyid"
            type="text"
            as={CustomFormInput}
            label="switch Key ID"
          />
           <Field
            name="rlogoid"
            type="text"
            as={CustomFormInput}
            label="R Logo ID"
          />
           <Field
            name="blogoid"
            type="text"
            as={CustomFormInput}
            label="B Logo ID"
          />
           <Field
            name="vas"
            type="text"
            as={CustomFormInput}
            label="vas"
          />
           <Field
            name="tmspay"
            type="text"
            as={CustomFormInput}
            label="Tms Pay"
          />
        
           <Field
            name="cardschemekeytypes"
            as={CustomSelectInput}
            label="Card Type"
            options={currencyOptions}
            value={formik.values.card_type || ""} 
            onChange={(e) => formik.setFieldValue('cardschemekeytypes', e.target.value)}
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
          disabled={loading} // Disable button when loading

        >
          Submit
        </LoadingButton>
        </StyledButtonWrapper>
      </FormikProvider>
    </>
  );
};

export default AddProfile;
