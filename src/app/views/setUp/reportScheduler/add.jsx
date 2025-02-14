import { useState, useEffect } from "react";
import { styled } from "@mui/material";
import { Field, FormikProvider, useFormik } from "formik";
import * as Yup from "yup";
import React from "react";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import CustomFormInput from "app/components/CustomInput";
import { StyledModalHeader } from "app/views/styles";
import apiCall from "app/utils/apiCall";
import {
  showToastError,
  showToastSuccess,
} from "app/components/Toast/ToastNotification";
import { CREATEREPORTSCHEDULER } from "app/auth/Constants";
import { LoadingButton } from "@mui/lab";
import { EDITREPORTSCHEDULER } from "app/auth/Constants";
import CustomSelectInput from "app/components/CustomSelectInput";
import {
  BugReportOutlined,
  DocumentScannerOutlined,
  ReportOutlined,
} from "@mui/icons-material";
import { mapOptions } from "app/utils/utils";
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
  emails: Yup.string().required(" required"),
  bankcode: Yup.string()
    .required("bank name is required")
    .test("is-three-digits", "code must be three digits", (value) => {
      return value.toString().length === 3;
    }),
});

const AddReportScheduler = ({
  editable = false,
  reportSchedulerData,
  onClose,
  handleGetAllReportSchedulers,
  bank,
}) => {
  const [loading, setLoading] = useState(false); // State for loading status
  const [bankName, setBankName] = useState("");

  const bankOptions = mapOptions(bank, "name", "code");

  const handleSubmit = async (values, { setSubmitting }) => {
    setLoading(true); // Set loading state to true when API call starts
    try {
      const instance = apiCall({ useFormData: false });

      let response;
      if (editable) {
        response = await instance.patch(
          `${EDITREPORTSCHEDULER}${reportSchedulerData.id}`,
          { ...values, bankname: bankName }
        ); // EDITBANK should be the edit endpoint
        showToastSuccess(
          response.data.message || "Schedule updated successfully"
        );
        onClose();
        handleGetAllReportSchedulers();
      } else {
        response = await instance.post(CREATEREPORTSCHEDULER, {
          ...values,
          bankname: bankName,
        });
        showToastSuccess(
          response.data.message || "Schedule created successfully"
        );
        onClose();
        handleGetAllReportSchedulers();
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
      bankcode: "",
      merchantId: "",
      emails: "",
      bankname: "",
    },
    validationSchema,
    onSubmit: handleSubmit,
  });
  useEffect(() => {
    if (editable && reportSchedulerData) {
        console.log(reportSchedulerData?.bankname);
      setBankName(reportSchedulerData?.bankname);
      formik.setValues({
        merchantId: reportSchedulerData?.merchantId,
        bankcode: reportSchedulerData?.bankcode,
        emails: reportSchedulerData?.emails,
      });
    }
  }, [editable, reportSchedulerData]);

  useEffect(() => {
    const bankname = bank.find(
      (value) => value.code == formik?.values?.bankcode
    );
    setBankName(bankname?.name);
  }, [formik?.values?.bankcode]);

  return (
    <>
      <StyledModalHeader>
        <DocumentScannerOutlined />
        <h3>{editable ? "Edit Report Scheduler" : "Add Report Scheduler"}</h3>
      </StyledModalHeader>

      <FormikProvider value={formik}>
        <StyledFormBody>
          <Field
            name="merchantId"
            type="text"
            as={CustomFormInput}
            label="Merchant Id"
          />
          <Field
            name="emails"
            type="text"
            as={CustomFormInput}
            label="Email(s)"
            placeholder={"example1@gmail.com, example2@gmail.com"}
          />
          <Field
            name="bankcode"
            as={CustomSelectInput}
            options={bankOptions}
            label="Bank Name"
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

export default AddReportScheduler;
