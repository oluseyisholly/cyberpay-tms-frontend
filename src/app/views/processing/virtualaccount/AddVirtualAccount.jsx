import { useState, useEffect } from "react";
import { styled, MenuItem } from "@mui/material";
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
import { CREATEVIRTUALACCT, EDITVIRTUALACCT } from "app/auth/Constants";
import { LoadingButton } from "@mui/lab";
import CustomSelectInput from "app/components/CustomSelectInput";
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
const banks = [
  {
    name: "fcmb",
  },
  {
    name: "zenith",
  },
];
const validationSchema = Yup.object().shape({
  preferredName: Yup.string().required(" required"),
  merchantid: Yup.string().required(" required"),
  firstName: Yup.string().required(" required"),
  lastName: Yup.string().required(" required"),
  email: Yup.string().required(" required"),
  phone: Yup.string().required(" required"),
  tid: Yup.string().required(" required"),
  bank: Yup.string()
    .required("Bank is required")
    .oneOf(banks.map((bank) => bank.name)),
});

const validationSchema2 = Yup.object().shape({
  preferredName: Yup.string().required(" required"),
});

const bankOptions = banks.map((item, index) => (
  <MenuItem key={index} value={item?.name}>
    {item?.name}
  </MenuItem>
));

const AddVirtualAccount = ({
  editable = false,
  VirtualData,
  onClose,
  handleGetAllVirtualAccount,
}) => {
  const [loading, setLoading] = useState(false); // State for loading status

  const handleSubmit = async (values, { setSubmitting }) => {
    setLoading(true); // Set loading state to true when API call starts
    try {
      const instance = apiCall({ useFormData: false });

      console.log(values);

      let response;
      const Editpayloads = {
        preferredName: values.preferredName,
        bank: values.bank,
      };

      console.log(Editpayloads);
      if (editable) {
        response = await instance.patch(
          `${EDITVIRTUALACCT}${VirtualData.account}`,
          Editpayloads
        );
        showToastSuccess(
          response.data.message || "Virtual Account updated successfully"
        );
        handleGetAllVirtualAccount();
        onClose();
      } else {
        response = await instance.post(CREATEVIRTUALACCT, values);
        showToastSuccess(
          response.data.message || "Virtual Account created successfully"
        );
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
      preferredName: "",
      merchantid: "",
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      tid: "",
      collectionAccount: "",
      bank: "",
    },
    validationSchema: editable ? validationSchema2 : validationSchema,
    onSubmit: handleSubmit,
  });
  useEffect(() => {
    if (editable && VirtualData) {
      formik.setValues({
        preferredName: VirtualData.account_name,
        merchantid: VirtualData.merchantid,
        merchant_name: VirtualData.merchant_name,
        tid: VirtualData.tid,
        collectionAccount: VirtualData.collection_account,
        bank: String(VirtualData.bank_name).toLowerCase(),
      });
    }
  }, [editable, VirtualData]);

  return (
    <>
      <StyledModalHeader>
        <AccountBalanceIcon />
        <h3>{editable ? "Edit Virtual Account" : "Add Virtual Account"}</h3>
      </StyledModalHeader>

      <FormikProvider value={formik}>
        <StyledFormBody>
          <Field
            name="preferredName"
            type="text"
            as={CustomFormInput}
            label="Name"
            disabled={loading}
          />
          <Field
            name="merchantid"
            type="text"
            as={CustomFormInput}
            label="Merchant ID"
            disabled={editable || loading}
          />
          {!editable && (
            <>
              <Field
                name="firstName"
                type="text"
                as={CustomFormInput}
                label="First Name"
                disabled={editable || loading}
              />
              <Field
                name="lastName"
                type="text"
                as={CustomFormInput}
                label="Last Name"
                disabled={editable || loading}
              />
              <Field
                name="email"
                type="email"
                as={CustomFormInput}
                label="Email"
                disabled={editable || loading}
              />
              <Field
                name="phone"
                type="text"
                as={CustomFormInput}
                label="Phone"
                disabled={editable || loading}
              />
            </>
          )}

          <Field
            name="tid"
            type="text"
            as={CustomFormInput}
            label="Terminal ID"
            disabled={editable || loading}
          />
          <Field
            name="collectionAccount"
            type="text"
            as={CustomFormInput}
            asterisk={false}
            label="Collection Account"
            disabled={editable || loading}
          />
          <Field
            name="bank"
            type="text"
            as={CustomSelectInput}
            label="Bank Name"
            options={bankOptions}
            disabled={editable || loading}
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

export default AddVirtualAccount;
