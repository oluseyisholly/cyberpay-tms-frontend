import { MenuItem, styled } from "@mui/material";
import { Field, FormikProvider, useFormik } from "formik";
import * as Yup from "yup";
import React from "react";
import ImageIcon from "@mui/icons-material/Image";
import CustomFormInput from "app/components/CustomInput";
import { StyledModalHeader } from "app/views/styles";
import CustomSelectInput from "app/components/CustomSelectInput";
import apiCall from "app/utils/apiCall";
import { EDITRECEIPT, CREATERECEIPT } from "app/auth/Constants";
import {
  showToastError,
  showToastSuccess,
} from "app/components/Toast/ToastNotification";
import { useState, useEffect } from "react";
import { LoadingButton } from "@mui/lab";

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
  name: Yup.string().required("Name is required"),
  showbarcode: Yup.boolean().required("Print Bar Code is required"),
  showlogo: Yup.boolean().required("Print Logo is required"),
  saveforreceipt: Yup.boolean().required("Save For Reprint is required"),
  footertext: Yup.string().required("Footer Text is required"),
  customercopylabel: Yup.string().required("Customer Copy Label is required"),
  merchantcopylabel: Yup.string().required("Merchant Copy Label is required"),
  footnotelabel: Yup.string().required("Foot Note Label is required"),
  normalfontsize: Yup.number().required("Font Size is required"),
  headerfontsize: Yup.number().required("Header Font Size is required"),
  amountfontsize: Yup.number().required("Amount Font Size is required"),
  printmerchantcopynumber: Yup.number().required(
    "Print Merchant Copy Number is required"
  ),
  printclientcopynumber: Yup.number().required(
    "Print Client Copy Number is required"
  ),
  headervalue: Yup.string().required("Header Value is required"),
});
const isLogoOptions = [
  { label: "true", value: "true" },
  { label: "false", value: "false" },
];
const isBarCodeOptions = [
  { label: "true", value: "true" },
  { label: "false", value: "false" },
];
const isSaveReprintOptions = [
  { label: "true", value: "true" },
  { label: "false", value: "false" },
];

const AddReciept = ({
  editable = false,
  receiptData,
  onClose,
  handleGetAllReciept,
}) => {
  const [loading, setLoading] = useState(false);
  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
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
      if (editable) {
        response = await instance.patch(
          `${EDITRECEIPT}${receiptData.id}`,
          formattedValues
        );
        showToastSuccess(
          response.data.message || "Receipt updated successfully"
        );
        onClose();
        handleGetAllReciept(); // Refresh the receipt list after editing
      } else {
        response = await instance.post(CREATERECEIPT, formattedValues);
        showToastSuccess(
          response.data.message || "Receipt created successfully"
        );
        onClose();
        handleGetAllReciept(); // Refresh the receipt list after editing
      }

      resetForm();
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
      showbarcode: "false",
      showlogo: "false",
      saveforreceipt: "false",
      footertext: "",
      customercopylabel: "",
      merchantcopylabel: "",
      footnotelabel: "",
      normalfontsize: 0,
      headerfontsize: 0,
      amountfontsize: 0,
      printmerchantcopynumber: 0,
      printclientcopynumber: 0,
      headervalue: "",
    },
    onSubmit: handleSubmit,
    validationSchema,
  });

  useEffect(() => {
    if (editable && receiptData) {
      formik.setValues({
        name: receiptData.name,
        showbarcode: receiptData.showbarcode ? "true" : "false",
        showlogo: receiptData.showlogo ? "true" : "false",
        saveforreceipt: receiptData.saveforreceipt ? "true" : "false",
        footertext: receiptData.footertext,
        customercopylabel: receiptData.customercopylabel,
        merchantcopylabel: receiptData.merchantcopylabel,
        footnotelabel: receiptData.footnotelabel,
        normalfontsize: receiptData.normalfontsize,
        headerfontsize: receiptData.headerfontsize,
        amountfontsize: receiptData.amountfontsize,
        printmerchantcopynumber: receiptData.printmerchantcopynumber,
        printclientcopynumber: receiptData.printclientcopynumber,
        headervalue: receiptData.headervalue,
      });
    }
  }, [editable, receiptData]);
  return (
    <>
      <StyledModalHeader>
        <ImageIcon />
        <h3>{editable ? "Edit Reciept" : "Add Reciept"}</h3>
      </StyledModalHeader>

      <FormikProvider value={formik}>
        <StyledFormBody>
          <Field name="name" type="text" as={CustomFormInput} label="Name" />

          <Field
            name="showbarcode"
            type="text"
            as={CustomSelectInput}
            label="Print Bar Code"
            options={isBarCodeOptions.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          />
          <Field
            name="showlogo"
            type="text"
            as={CustomSelectInput}
            label="Print Logo"
            options={isLogoOptions.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          />

          <Field
            name="saveforreceipt"
            type="text"
            as={CustomSelectInput}
            label="Save For Reprint"
            options={isSaveReprintOptions.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          />
          <Field
            name="footertext"
            type="text"
            as={CustomFormInput}
            label="Footer Text"
          />
          <Field
            name="customercopylabel"
            type="text"
            as={CustomFormInput}
            label="Customer Copy Label"
          />
          <Field
            name="merchantcopylabel"
            type="text"
            as={CustomFormInput}
            label="Merchant Copy Label"
          />
          <Field
            name="footnotelabel"
            type="text"
            as={CustomFormInput}
            label="Foot Note Label"
          />
          <Field
            name="normalfontsize"
            type="number"
            as={CustomFormInput}
            label="Font Size"
          />
          <Field
            name="headerfontsize"
            type="number"
            as={CustomFormInput}
            label="Header Font Size"
          />
          <Field
            name="amountfontsize"
            type="number"
            as={CustomFormInput}
            label="Amount Font Size"
          />
          <Field
            name="printmerchantcopynumber"
            type="number"
            as={CustomFormInput}
            label="Print Merchant Copy Number"
          />
          <Field
            name="printclientcopynumber"
            type="number"
            as={CustomFormInput}
            label="Print Client Copy Number"
          />
          <Field
            name="headervalue"
            type="text"
            as={CustomFormInput}
            label="Header Value"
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

export default AddReciept;
