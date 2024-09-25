import { Icon, MenuItem, styled } from "@mui/material";
import { Field, FormikProvider, useFormik } from "formik";
import * as Yup from "yup";
import React, {useState} from "react";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import CustomFormInput from "app/components/CustomInput";
import { StyledModalHeader } from "app/views/styles";
import CustomSelectInput from "app/components/CustomSelectInput";
import { CREATEBANKUSERS } from "app/auth/Constants";
import apiCall from "app/utils/apiCall";
import { showToastError, showToastSuccess } from "app/components/Toast/ToastNotification";
import { LoadingButton } from "@mui/lab";

const StyledFormBody = styled("div")(() => ({
  display: "grid",
  gap: "10px",
  marginBlock: "30px",
}));

const StyledButtonWrapper = styled("div")(() => ({
  display: "flex",
  justifyContent: "end",
  marginBlock: "30px",
}));

const validationSchema = Yup.object().shape({
  fullname: Yup.string().required(" required"),
  username: Yup.string().required(" required"),
  phonenumber: Yup.string().required(" required"),
  email: Yup.string()
    .email("Invalid email address") // Validates the field to be a proper email
    .required("Email is required"),
  bankname: Yup.string().required("Email is required"),
});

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

const bankOptions = banks.map((item) => (
  <MenuItem key={item?.code} value={item?.name}>
    {item?.name}
  </MenuItem>
));

const AddBankUser = ({ editable = false, onClose }) => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values, { setSubmitting }) => {
    setLoading(true);
    try {
      const instance = apiCall({ useFormData: false });
  
      // Convert string values to booleans
      const formattedValues = {
        ...values,
        showbarcode: values.showbarcode === "true",
        showlogo: values.showlogo === "true",
        saveforreceipt: values.saveforreceipt === "true",
      };
  
      let response;
 
        response = await instance.post(CREATEBANKUSERS, formattedValues);
        showToastSuccess(
          response.data.message || "Bank user created successfully"
        );
        onClose();
    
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
      fullname: "",
      username: "",
      phonenumber: "",
      email: "",
      bankname: "",
    },
    onSubmit: handleSubmit,
    validationSchema,
  });

  return (
    <>
      <StyledModalHeader>
        <PeopleAltIcon />
        <h3>Add Bank User</h3>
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
          />
          <Field
            name="email"
            type="text"
            as={CustomFormInput}
            label="Email Address"
          />
          <Field
            name="phonenumber"
            type="text"
            as={CustomFormInput}
            label="Phone number"
          />
          <Field
            name="bankname"
            type="text"
            as={CustomSelectInput}
            label="Bank Name"
            options={bankOptions}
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

export default AddBankUser;
