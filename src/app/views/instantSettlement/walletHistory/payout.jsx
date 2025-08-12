import { GETINSTANTSETTLEMENTMERCHANT, PAYOUT } from "app/auth/Constants";
import apiCall from "app/utils/apiCall";
import { useState } from "react";
import ImageIcon from "@mui/icons-material/Image";
import {
  StyledModalHeader,
  StyledViewBody,
  StyledFooter,
} from "app/views/styles";
import { styled } from "@mui/system";
import CustomCircularProgress from "app/components/CircularProgress";
import { useEffect } from "react";
import {
  errorResolver,
  formartfromNaira,
  formartToNaira,
} from "app/utils/utils";
import { IconButton } from "@mui/material";
import CustomButton from "app/components/Button";
import { Field, FormikProvider, useFormik } from "formik";
import * as Yup from "yup";
import { LoadingButton } from "@mui/lab";
import CustomFormInput from "app/components/CustomInput";
import NairaInput from "app/components/NairaInput";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import CustomTextField from "app/components/CustomTextFeild";
import CustomTextArea from "app/components/CustomTextFeild";
import {
  showToastError,
  showToastSuccess,
} from "app/components/Toast/ToastNotification";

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

const Payout = () => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      let _values = {
        ...values,
        amount: formartfromNaira(values.amount),
      };
      setLoading(true);
      const instance = apiCall({ useFormData: false });
      const response = await instance.post(PAYOUT, _values);

      showToastSuccess(response.data.message || "Payout Sucessful");
      setSubmitting(false); // Reset form submitting state
    } catch (e) {
      showToastError(errorResolver(e));
    } finally {
      setLoading(false); // Reset loading state
    }

    setLoading(false);
  };

  const validationSchema = Yup.object().shape({
    amount: Yup.string().required("Amount is required"),
    narration: Yup.string().required("Narration is required"),
  });

  const formik = useFormik({
    initialValues: {
      amount: "",
      narration: "",
    },
    validationSchema,
    onSubmit: handleSubmit,
  });

  return (
    <div>
      <StyledModalHeader>
        <AccountBalanceIcon />
        <h3>{"PayOut"}</h3>
      </StyledModalHeader>
      <FormikProvider value={formik}>
        <StyledFormBody>
          <Field name="amount" type="text" as={NairaInput} label="Amount" />
          <Field
            name="narration"
            type="text"
            as={CustomTextArea}
            label="Narration"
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
    </div>
  );
};

export default Payout;
