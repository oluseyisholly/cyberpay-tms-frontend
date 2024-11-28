import { Icon, MenuItem, styled } from "@mui/material";
import { Field, FormikProvider, useFormik } from "formik";
import * as Yup from "yup";
import React from "react";
import WifiCalling3Icon from '@mui/icons-material/WifiCalling3';
import CustomFormInput from "app/components/CustomInput";
import CustomButton from "app/components/Button";
import { StyledModalHeader } from "app/views/styles";
import apiCall from "app/utils/apiCall";
import { showToastError, showToastSuccess } from "app/components/Toast/ToastNotification";
import { EDITCURRENCY, CREATECURRENCY } from "app/auth/Constants";
import { useState, useEffect } from "react";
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
  name: Yup.string().required(" required"),
    abbreviation: Yup.string().required(" required"),
    code: Yup.number().required(" required"),
    minorunit: Yup.string().required(" required"),
    remarks: Yup.string().required(" required")


});

// const ssl = [
//   {
//     name: "Available",
//     code: "059",
//   },
//   {
//     name: "Not Available",
//     code: "050",
//   },
// ];

// const sslOptions = ssl.map((item) => (
//   <MenuItem key={item?.code} value={item?.name}>
//     {item?.name}
//   </MenuItem>
// ));

const AddCurrency = ({ editable = false, CurrencyData, onClose, getAllCurrencies }) => {
  const [loading , setLoading] = useState(false)
  const handleSubmit = async (values, { setSubmitting }) => {
    setLoading(true); 

    try {
      const instance = apiCall({ useFormData: false });
      let response;
      if (editable) {
        response = await instance.patch(`${EDITCURRENCY}/${CurrencyData.id}`, values); 
        showToastSuccess(response.data.message || "Currency updated successfully, Kindly reload page");
        onClose();
        getAllCurrencies();
      } else {
        response = await instance.post(CREATECURRENCY, values);
        showToastSuccess(response.data.message || "Currency created successfully, Kindly reload page");
        onClose();
        getAllCurrencies();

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
    initialValues:{
      name: "",
      abbreviation: "",
      code: 0,
      minorunit: "",
      remarks: ""
    },
    onSubmit: handleSubmit,
    validationSchema,
  });

  useEffect(() => {
    if (editable && CurrencyData) {
      formik.setValues({
        name: CurrencyData.name,
        abbreviation: CurrencyData.abbreviation,
        code: Number(CurrencyData.code),
        minorunit: CurrencyData.minorunit,
        remarks: CurrencyData.remarks
      });
    }
  }, [editable, CurrencyData]);


  return (
    <>
      <StyledModalHeader>
        <WifiCalling3Icon />
        <h3>{editable ? "Edit Currencies" : "Add Currencies"}</h3>
      </StyledModalHeader>

      <FormikProvider value={formik}>
  <form onSubmit={formik.handleSubmit}>
    <StyledFormBody>
      <Field name="name" type="text" as={CustomFormInput} label="Name" />
      <Field name="abbreviation" type="text" as={CustomFormInput} label="Abbreviation" />
      <Field name="code" type="number" as={CustomFormInput} label="Code" />
      <Field name="minorunit"  type="text" as={CustomFormInput} label="Minor Unit" />
      <Field
        name="remarks"
        type="text"
        as={CustomFormInput}
        label="Remarks"
      />
    </StyledFormBody>

    <StyledButtonWrapper>
      <LoadingButton
        type="submit"
        color="primary"
        loading={loading}
        variant="contained"
        sx={{ my: 2 }}
        disabled={loading}
      >
        Submit
      </LoadingButton>
    </StyledButtonWrapper>
  </form>
</FormikProvider>

    </>
  );
};

export default AddCurrency;
