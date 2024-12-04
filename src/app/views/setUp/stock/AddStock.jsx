import { styled } from "@mui/material";
import { Field, FormikProvider, useFormik, Form } from "formik";
import * as Yup from "yup";
import React, { useState, useEffect } from "react";
import TerminalIcon from '@mui/icons-material/Terminal';
import CustomFormInput from "app/components/CustomInput";
import { StyledModalHeader } from "app/views/styles";
import apiCall from "app/utils/apiCall";
import { showToastError, showToastSuccess } from "app/components/Toast/ToastNotification";
import { CREATESTOCK, EDITSTOCK } from "app/auth/Constants";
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
  terminalname: Yup.string().required(" required"),
  typeofterminal: Yup.string().required(" required"),
  manufacturer: Yup.string().required(" required"),
  model: Yup.string().required(" required"),
  specs: Yup.string().required(" required"),
  manufactureddate: Yup.string().required(" required"),
  serialnumber: Yup.string().required(" required"),
  terminalid: Yup.string().required(" required"),
  appversion: Yup.string().required(" required"),
  remarks: Yup.string().required(" required")
});

const AddStock = ({ editable = false, StockData, onClose, handleGetAllStocks}) => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values, { setSubmitting }) => {
    setLoading(true); 
    try {
      const instance = apiCall({ useFormData: false });
      let response;
      if (editable) {
        response = await instance.patch(`${EDITSTOCK}${StockData.id}`, values); 
        showToastSuccess(response.data.message || "Stock updated successfully");
        onClose();
        handleGetAllStocks();
      } else {
        response = await instance.post(CREATESTOCK, values);
        showToastSuccess(response.data.message || "Stock created successfully, Kindly reload page");
        onClose();
        handleGetAllStocks();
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
      terminalname: "",
      typeofterminal: "",
      manufacturer: "",
      model: "",
      specs: "",
      manufactureddate: "",
      serialnumber: "",
      terminalid: "",
      appversion: "",
      remarks: ""
    },
    onSubmit: handleSubmit,
    validationSchema,
  });

  useEffect(() => {
    if (editable && StockData) {
      formik.setValues({
        terminalname: StockData.terminalname,
        typeofterminal: StockData.typeofterminal,
        manufacturer: StockData.manufacturer,
        model: StockData.model,
        specs: StockData.specs,
        manufactureddate: StockData.manufactureddate,
        serialnumber: StockData.serialnumber,
        terminalid: StockData.terminalid,
        appversion: StockData.appversion,
        remarks: StockData.remarks
      });
    }
  }, [editable, StockData]);

  return (
    <>
      <StyledModalHeader>
        <TerminalIcon/>
        <h3>{editable ? "Edit Stock" : "Add Stock"}</h3>
      </StyledModalHeader>

      <FormikProvider value={formik}>
        <Form> {/* Wrap your fields in Formik's <Form> component */}
          <StyledFormBody>
            <Field
              name="terminalname" // Removed the extra space
              type="text"
              as={CustomFormInput}
              label="Terminal Name"
            />
            <Field
              name="typeofterminal" // Removed the extra space
              type="text"
              as={CustomFormInput}
              label="Terminal Type"
            />
            <Field
              name="manufacturer"
              type="text"
              as={CustomFormInput}
              label="Manufacturer"
            />
            <Field
              name="model"
              type="text"
              as={CustomFormInput}
              label="Model"
            />
            <Field
              name="specs"
              type="text"
              as={CustomFormInput}
              label="Specs"
            />
            <Field
              name="manufactureddate"
              type="text"
              as={CustomFormInput}
              label="Manufactured Date"
            />
            <Field
              name="serialnumber"
              type="text"
              as={CustomFormInput}
              label="Serial Number"
            />
            <Field
              name="terminalid"
              type="text"
              as={CustomFormInput}
              label="Terminal ID"
            />
            <Field
              name="appversion"
              type="text"
              as={CustomFormInput}
              label="App Version"
            />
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
        </Form>
      </FormikProvider>
    </>
  );
};

export default AddStock;
