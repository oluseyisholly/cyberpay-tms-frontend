import { PAYOUT } from "app/auth/Constants";
import apiCall from "app/utils/apiCall";
import { useState } from "react";
import { StyledModalHeader } from "app/views/styles";
import { styled } from "@mui/system";
import { errorResolver, formartfromNaira } from "app/utils/utils";
import { Field, FormikProvider, useFormik } from "formik";
import * as Yup from "yup";
import { LoadingButton } from "@mui/lab";
import NairaInput from "app/components/NairaInput";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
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

const Payout = ({
  handleGetWalletTransactionHistory,
  handleClosePayout,
  balance,
}) => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    try {
      let _values = {
        ...values,
        amount: formartfromNaira(values.amount),
        balance,
      };
      setLoading(true);
      const instance = apiCall({ useFormData: false });
      const response = await instance.post(PAYOUT, _values);

      showToastSuccess(response.data.message || "Payout Successful");
      setSubmitting(false); // Reset form submitting state
      resetForm();
      handleClosePayout();
      handleGetWalletTransactionHistory();
    } catch (e) {
      showToastError(errorResolver(e));
    } finally {
      setLoading(false); // Reset loading state
    }

    setLoading(false);
  };

  const validationSchema = Yup.object().shape({
    amount: Yup.string()
      .required("Amount is required")
      .test(
        "is-valid-number",
        "Amount must be a valid not less than 100 Naira",
        (value) => {
          // Convert string to number
          const number = formartfromNaira(value);
          // Check if it's a valid number and <= 100
          return !isNaN(number) && number >= 100;
        }
      )
      .test("is-less-than-balance", "Insufficient Balance", (value) => {
        // Convert string to number
        const number = formartfromNaira(value);
        // Check if it's a valid number and <= 100
        return number <= balance / 100;
      }),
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
