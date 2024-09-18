import { Icon, MenuItem, styled } from "@mui/material";
import { Field, FormikProvider, useFormik } from "formik";
import * as Yup from "yup";
import React,{useState} from "react";
import ImageIcon from "@mui/icons-material/Image";
import CustomFormInput from "app/components/CustomInput";
import CustomButton from "app/components/Button";
import { StyledModalHeader } from "app/views/styles";
import CustomSelectInput from "app/components/CustomSelectInput";
import apiCall from "app/utils/apiCall";
import { showToastError, showToastSuccess } from "app/components/Toast/ToastNotification";
import { CREATEPROFILE, EDITPROFILE } from "app/auth/Constants";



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
  datemodified: Yup.string().required("required"),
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

const AddProfile = ({ editable = false, ProfileData, onClose }) => {
  const [loading, setLoading] = useState(false); // State for loading status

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
  datemodified: "",
  remarks: "",
    },
    onSubmit: handleSubmit,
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
            name="commsid"
            type="text"
            as={CustomFormInput}
            label="Banks"
          />
          <Field
            name="callhomeid"
            type="text"
            as={CustomFormInput}
            label="Communications"
          />
          <Field
            name="receiptid"
            type="text"
            as={CustomFormInput}
            label="Reciept"
          />
          <Field
            name="hostid"
            type="text"
            as={CustomFormInput}
            label="Reciept Logo"
          />
           <Field
            name="switchkeyid"
            type="text"
            as={CustomFormInput}
            label="Background Logo"
          />
           <Field
            name="currencyid"
            type="text"
            as={CustomFormInput}
            label="Call Home"
          />
           <Field
            name=" bankid"
            type="text"
            as={CustomFormInput}
            label="EMV Host"
          />
           <Field
            name="transactiontypesarray"
            type="text"
            as={CustomFormInput}
            label="USSD Host"
          />
           <Field
            name="hostarray"
            type="text"
            as={CustomFormInput}
            label="Emv Host Keys"
          />
           <Field
            name=" datemodified"
            type="text"
            as={CustomFormInput}
            label="USSD Host keys"
          />
           <Field
            name="remarks"
            type="text"
            as={CustomFormInput}
            label="VAS"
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
