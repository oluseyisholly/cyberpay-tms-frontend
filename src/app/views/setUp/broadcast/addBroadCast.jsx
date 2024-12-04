import { Icon, MenuItem, styled } from "@mui/material";
import { Field, FormikProvider, useFormik, Form } from "formik";
import * as Yup from "yup";
import React from "react";
import CampaignIcon from "@mui/icons-material/Campaign";
import CustomFormInput from "app/components/CustomInput";
import CustomButton from "app/components/Button";
import { StyledModalHeader } from "app/views/styles";
import CustomSelectInput from "app/components/CustomSelectInput";
import apiCall from "app/utils/apiCall";
import {
  showToastError,
  showToastSuccess,
} from "app/components/Toast/ToastNotification";
import { EDITBROADCAST, CREATEBROADCAST, GETBANK } from "app/auth/Constants";
import { useState, useEffect } from "react";
import { LoadingButton } from "@mui/lab";
import apiCall2 from "app/utils/apiCall2";
import { mapOptions } from "app/utils/utils";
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
  destinationip: Yup.string().required(" required"),
  destinationport: Yup.string().required("required"),
  url: Yup.string().required(" required"),
  protocol: Yup.string().required("required"),
  merchantname: Yup.string().required(" required"),
  merchantid: Yup.string().required("required"),
  bankcode: Yup.string().required("required"),
  bankname: Yup.string().required("required"),
  // remarks: Yup.string().required("required"),
});

const protocol = [
  {
    name: "http://",
    code: "059",
  },
  {
    name: "https://",
    code: "050",
  },
];

const protocolOptions = protocol.map((item) => (
  <MenuItem key={item?.code} value={item?.name}>
    {item?.name}
  </MenuItem>
));

const AddBroadCast = ({ editable = false, BroadcastData, onClose, handleGetAllBroadCast}) => {
  const [loading, setLoading] = useState(false);
  const [banks, setBanks] = useState([]);
  const handleSubmit = async (values, { setSubmitting }) => {
    setLoading(true);
    try {
      const instance = apiCall({ useFormData: false });
      let response;
      if (editable) {
        response = await instance.patch(
          `${EDITBROADCAST}/${BroadcastData.id}`,
          values
        );
        showToastSuccess(
          response.data.message ||
            "Broadcast updated successfully, Kindly reload page"
        );
        onClose();
        handleGetAllBroadCast()
      } else {
        response = await instance.post(CREATEBROADCAST, values);
        showToastSuccess(
          response.data.message ||
            "Broadcast created successfully, Kindly reload page"
        );
        onClose();
        handleGetAllBroadCast()

      }
    } catch (error) {
      const errorMessage = error?.response?.data?.message || "Operation failed";
      showToastError(errorMessage);
    } finally {
      setLoading(false);
      setSubmitting(false);
    }
  };

  //Get Bank Options
  const GetBanks = async () => {
    setLoading(true);
    const instance = apiCall2({ useFormData: false });

    try {
      const response = await instance.get(GETBANK);

      setBanks(response.data.data);
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to get all Profile";
      showToastError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const formik = useFormik({
    initialValues: {
      destinationip: "",
      destinationport: "",
      url: "",
      protocol: "",
      merchantname: "",
      merchantid: "",
      bankname: "",
      bankcode: "",
      remarks: "",
    },
    onSubmit: handleSubmit,
    validationSchema,
  });

  useEffect(() => {
    GetBanks();
  }, []);

  useEffect(() => {
    if (editable && BroadcastData) {
      formik.setValues({
        destinationip: BroadcastData.destinationip,
        destinationport: BroadcastData.destinationport,
        url: BroadcastData.url,
        protocol: BroadcastData.protocol,
        merchantname: BroadcastData.merchantname,
        merchantid: BroadcastData.merchantid,
        bankname: BroadcastData.bankname,
        bankcode: BroadcastData.bankcode,
        remarks: BroadcastData.remarks,
      });
    }
  }, [editable, BroadcastData]);

  useEffect(() => {
    if (!formik.values.bankname) return;
    const result = banks.find((item) => item?.name == formik.values?.bankname);
    formik.setFieldValue("bankcode", result?.code);
  }, [formik.values.bankname]);

  const BankOptions = mapOptions(banks, "name");

  return (
    <>
      <StyledModalHeader>
        <CampaignIcon />
        <h3>{editable ? "Edit Broadcast" : "Add Broadcast"}</h3>
      </StyledModalHeader>

      <FormikProvider value={formik}>
        <Form>
          <StyledFormBody>
            <Field
              name="destinationip"
              type="text"
              as={CustomFormInput}
              label="Destination Ip"
            />
            <Field
              name="destinationport"
              type="text"
              as={CustomFormInput}
              label="Destination Port"
            />
            <Field name="url" type="text" as={CustomFormInput} label="URL" />
            <Field
              name="protocol"
              type="text"
              as={CustomSelectInput}
              label="Protocol"
              options={protocolOptions}
            />
            <Field
              name="merchantname"
              type="text"
              as={CustomFormInput}
              label="Merchant Name"
            />
            <Field
              name="merchantid"
              type="text"
              as={CustomFormInput}
              label="Merchant Id"
            />
            {/* <Field
              name="bankname"
              type="text"
              as={CustomFormInput}
              label="Bank Name"
            /> */}
            <Field
              name="bankname"
              type="text"
              as={CustomSelectInput}
              label="Bank"
              options={BankOptions}
            />
            <Field
              name="bankcode"
              type="text"
              as={CustomFormInput}
              disabled={true}
              label="Bank Code"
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

export default AddBroadCast;
