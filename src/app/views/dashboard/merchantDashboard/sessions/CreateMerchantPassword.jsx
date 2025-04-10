import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  Card,
  Checkbox,
  Grid,
  TextField,
  Box,
  IconButton,
  InputAdornment,
  styled,
  useTheme,
} from "@mui/material";
import { LoadingButton } from "@mui/lab";
import { Formik } from "formik";
import * as Yup from "yup";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";


import useAuth from "app/hooks/useAuth";
import { Paragraph } from "app/components/Typography";
import {
  showToastError,
  showToastSuccess,
} from "app/components/Toast/ToastNotification";
import apiCallForMerchant from "app/utils/merchantapiCall";
import { CREATEMERCHANTPASSWORD } from "app/auth/Constants";
import Logo from "app/components/Logo";
import { RemoveRedEyeSharp } from "@mui/icons-material";

// STYLED COMPONENTS
const FlexBox = styled(Box)(() => ({
  display: "flex",
}));

const ContentBox = styled("div")(() => ({
  height: "100%",
  padding: "32px",
  position: "relative",
  background: "rgba(0, 0, 0, 0.01)",
}));

const StyledRoot = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "#1A2038",
  minHeight: "100% !important",
  "& .card": {
    width: "400px",
    minWidth: "200px",
    minHeight: 400,
    margin: "1rem",
    display: "flex",
    borderRadius: 12,
    alignItems: "center",
    [theme.breakpoints.down("sm")]: {
      width: "90%", // Full width on small screens
      margin: "0", // Remove margin for small screens
    },
  },

  ".img-wrapper": {
    paddingTop: "20px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    TextAlign: "center",
  },
}));

// form field validation schema
const validationSchema = Yup.object().shape({
  password: Yup.string()
    .min(6, "Password must be 6 character length")
    .required("Password is required!"),
  email: Yup.string().required("Email is required!"),
  username: Yup.string().required("Username is required!"),
  confirmpassword: Yup.string().required("Username is required!"),
});

export default function CreateUserPassword() {
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();

  const email = searchParams.get("email"); // Get the value of the "id" parameter
  const username = searchParams.get("username");

  const initialValues = {
    username,
    email,
    password: "",
    confirmpassword: "",
  };

  const handleSubmit = async (values, { setSubmitting }) => {
    setLoading(true);
    try {
      const instance = apiCallForMerchant({ useFormData: false });

      let response;

      response = await instance.post(CREATEMERCHANTPASSWORD, values);
      showToastSuccess(
        response.data.message || "Password created successfully"
      );
      navigate("/merchant/login");
    } catch (error) {
      const errorMessage = error?.response?.data?.message || "Operation failed";
      showToastError(errorMessage);
    } finally {
      setLoading(false); // Reset loading state
      setSubmitting(false); // Reset form submitting state
    }
  };

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };


  const handleClickCOnfirmShowPassword = () => {
    setShowConfirmPassword(!showPassword);
  };

  return (
    <StyledRoot>
      <Card className="card">
        <Grid>
          <div className="img-wrapper">
            <Logo />
          </div>

          <ContentBox>
            <Formik
              onSubmit={handleSubmit}
              initialValues={initialValues}
              validationSchema={validationSchema}
            >
              {({
                values,
                errors,
                touched,
                handleChange,
                handleBlur,
                handleSubmit,
              }) => (
                <form onSubmit={handleSubmit}>
                  <TextField
                    fullWidth
                    size="small"
                    type="text"
                    name="username"
                    label="Username"
                    placeholder={values.username ? "" : "Enter your username"}
                    variant="outlined"
                    onBlur={handleBlur}
                    value={values.username}
                    onChange={handleChange}
                    helperText={touched.username && errors.username}
                    error={Boolean(errors.username && touched.username)}
                    sx={{ mb: 3 }}
                  />
                  <TextField
                    fullWidth
                    size="small"
                    type="text"
                    name="email"
                    label="Email"
                    placeholder={values.email ? "" : "Enter your email"}
                    variant="outlined"
                    onBlur={handleBlur}
                    value={values.email}
                    onChange={handleChange}
                    helperText={touched.email && errors.email}
                    error={Boolean(errors.email && touched.email)}
                    sx={{ mb: 3 }}
                  />

                  <TextField
                    fullWidth
                    size="small"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    label="Password"
                    placeholder={values.password ? "" : "Enter your password"}
                    variant="outlined"
                    onBlur={handleBlur}
                    value={values.password}
                    onChange={handleChange}
                    helperText={touched.password && errors.password}
                    error={Boolean(errors.password && touched.password)}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            aria-label="toggle password visibility"
                            onClick={handleClickShowPassword}
                            edge="end"
                          >
                            {showPassword ? (
                              <VisibilityOffIcon />
                            ) : (
                              <RemoveRedEyeSharp />
                            )}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                    sx={{ mb: 3 }}
                  />
                  <TextField
                    fullWidth
                    size="small"
                    name="confirmpassword"
                    type={showConfirmPassword ? "text" : "confirm password"}
                    label="confirm password"
                    placeholder={
                      values.confirmpassword ? "" : "Enter your confirmpassword"
                    }
                    variant="outlined"
                    onBlur={handleBlur}
                    value={values.confirmpassword}
                    onChange={handleChange}
                    helperText={
                      touched.confirmpassword && errors.confirmpassword
                    }
                    error={Boolean(
                      errors.confirmpassword && touched.confirmpassword
                    )}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            aria-label="toggle password visibility"
                            onClick={handleClickCOnfirmShowPassword}
                            edge="end"
                          >
                            {showConfirmPassword ? (
                              <VisibilityOffIcon />
                            ) : (
                              <RemoveRedEyeSharp />
                            )}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                    sx={{ mb: 3 }}
                  />

                  <LoadingButton
                    type="submit"
                    color="primary"
                    loading={loading}
                    variant="contained"
                    sx={{ my: 2 }}
                  >
                    Create Password
                  </LoadingButton>
                </form>
              )}
            </Formik>
          </ContentBox>
        </Grid>
      </Card>
    </StyledRoot>
  );
}
