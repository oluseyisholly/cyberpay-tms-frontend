import { Icon, MenuItem, styled } from "@mui/material";
import { Field, FormikProvider, useFormik } from "formik";
import * as Yup from "yup";
import React, { useState } from "react";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import CustomFormInput from "app/components/CustomInput";
import { StyledModalHeader } from "app/views/styles";
import CustomSelectInput from "app/components/CustomSelectInput";
import {
  CREATEBANKUSERS,
  EDITBANK,
  EDITBANKUSER,
  GETBANK,
  MODIFYUSER,
} from "app/auth/Constants";
import apiCall from "app/utils/apiCall";
import {
  showToastError,
  showToastSuccess,
} from "app/components/Toast/ToastNotification";
import { LoadingButton } from "@mui/lab";
import { mapOptions } from "app/utils/utils";
import { useEffect } from "react";
import apiCall2 from "app/utils/apiCall2";
import { verifyData } from "app/utils/constant";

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
    .email("Invalid email address")
    .required("Email is required"),
  code: Yup.string().required("Email is required"),
});

//Get Bank Options

const AddBankUser = ({
  editable = false,
  onClose,
  handleGetAllBankUsers,
  bankUserData,
}) => {
  const [loading, setLoading] = useState(false);
  const [banks, setBanks] = useState([]);

  console.log(bankUserData?.approved !== verifyData?.false || !editable);
  console.log(loading);

  const GetBanks = async () => {
    setLoading(true);
    const instance = apiCall2({ useFormData: false });

    try {
      const response = await instance.get(GETBANK);

      setBanks(response.data.data);
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to get all Banks";
      showToastError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    GetBanks();
  }, []);

  useEffect(() => {
    if (editable && bankUserData) {
      formik.setValues({ ...bankUserData });
    }
  }, [editable, bankUserData]);

  const handleSubmit = async (values, { setSubmitting }) => {
    setLoading(true);
    try {
      const instance = apiCall({ useFormData: false });

      if (editable) {
        const response = await instance.patch(
          `${EDITBANKUSER}${bankUserData.id}`,
          values
        );
        showToastSuccess(
          response.data.message || "Bank User Edited successfully"
        );
        handleGetAllBankUsers();
        onClose();
      } else {
        const response = await instance.post(CREATEBANKUSERS, values);
        showToastSuccess(
          response.data.message || "Bank User created successfully"
        );
        handleGetAllBankUsers();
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
      fullname: "",
      username: "",
      phonenumber: "",
      email: "",
      bankname: "",
      code: "",
    },
    onSubmit: handleSubmit,
    validationSchema,
  });

  useEffect(() => {
    if (!formik.values.code) return;
    const result = banks.find((item) => item?.code == formik.values?.code);
    formik.setFieldValue("bankname", result?.name);
  }, [formik.values.code]);

  const BankOptions = mapOptions(banks, "name", "code");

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
            name="phonenumber"
            type="text"
            as={CustomFormInput}
            label="Phone number"
          />
          <Field
            name="code"
            type="text"
            as={CustomSelectInput}
            label="Bank Name"
            options={BankOptions}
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
            disabled={

              ((loading || bankUserData?.approved !== verifyData?.false) && editable)
            }
          >
            Submit
          </LoadingButton>
        </StyledButtonWrapper>
      </FormikProvider>
    </>
  );
};

export default AddBankUser;
