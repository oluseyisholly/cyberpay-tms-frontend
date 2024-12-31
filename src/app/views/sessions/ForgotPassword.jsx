import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Card, Grid, styled, TextField } from "@mui/material";
import apiCall from "app/utils/apiCall";
import {
  showToastError,
  showToastSuccess,
} from "app/components/Toast/ToastNotification";
import { LoadingButton } from "@mui/lab";
import { FORGOTPASSWORD } from "app/auth/Constants";
import { Field, FormikProvider, useFormik } from "formik";
import * as Yup from "yup";
import CustomFormInput from "app/components/CustomInput";
import Logo from "app/components/Logo";

// STYLED COMPONENTS
const StyledRoot = styled("div")(() => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "#1A2038",
  minHeight: "100vh !important",

  "& .card": {
    maxWidth: 800,
    margin: "1rem",
    borderRadius: 12,
  },

  "& .iconWrapper": {
    paddingInline: "2rem",
  },

  ".img-wrapper": {
    display: "flex",
    padding: "2rem",
    alignItems: "center",
    justifyContent: "center",
  },
}));

const ContentBox = styled("div")(({ theme }) => ({
  padding: 32,
  background: theme.palette.background.default,
}));
const validationSchema = Yup.object().shape({
  email: Yup.string().required(" required"),
});
export default function ForgotPassword() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const handleSubmit = async (values, { setSubmitting }) => {
    setLoading(true);
    try {
      const instance = apiCall({ useFormData: false });

      const response = await instance.post(FORGOTPASSWORD, values);
      showToastSuccess(response.data.message || "Password reset successfully");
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
      email: "",
    },
    onSubmit: handleSubmit,
    validationSchema,
  });

  return (
    <FormikProvider value={formik}>
      <StyledRoot>
        <Card className="card">
          <Grid container>
            <Grid item xs={12}>
              <div className="img-wrapper">
                <img
                  width="300"
                  src="/assets/images/illustrations/dreamer.svg"
                  alt=""
                />
              </div>
              <div className="iconWrapper">
                <Logo />
              </div>

              <ContentBox>
                <form onSubmit={handleSubmit}>
                  <Field
                    name="email"
                    type="text"
                    as={CustomFormInput}
                    label="Email Address"
                  />

                  <LoadingButton
                    type="submit"
                    fullWidth
                    color="primary"
                    loading={loading}
                    variant="contained"
                    sx={{ my: 0.7, mt: 2 }}
                    onClick={() => formik.handleSubmit()}
                    disabled={loading}
                  >
                    Reset Password
                  </LoadingButton>

                  <Button
                    fullWidth
                    color="primary"
                    variant="outlined"
                    onClick={() => navigate(-1)}
                    
                  >
                    Go Back
                  </Button>
                </form>
              </ContentBox>
            </Grid>
          </Grid>
        </Card>
      </StyledRoot>
    </FormikProvider>
  );
}
