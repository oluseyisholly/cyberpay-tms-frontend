import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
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

import useAuth from "app/hooks/useAuth";
import { Paragraph } from "app/components/Typography";
import { showToastError, showToastSuccess } from "app/components/Toast/ToastNotification";
import Logo from "app/components/Logo";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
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

const StyledRoot = styled("div")(() => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "#1A2038",
  minHeight: "100% !important",
  "& .card": {
    maxWidth: 800,
    minHeight: 400,
    margin: "1rem",
    display: "flex",
    borderRadius: 12,
    alignItems: "center",
  },

  ".img-wrapper": {
    height: "100%",
    minWidth: 320,
    display: "flex",
    padding: "2rem",
    alignItems: "center",
    justifyContent: "center",
  },
}));

// form field validation schema
const validationSchema = Yup.object().shape({
  password: Yup.string()
    .min(6, "Password must be 6 character length")
    .required("Password is required!"),
  username: Yup.string().required("Username is required!"),
});

export default function MerchantLogin() {
  const theme = useTheme();
  const navigate = useNavigate();
  const [loginAttempts, setLoginAttempts] = useState(1); // Track login attempts

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const { merchantLogin } = useAuth();

  const initialValues = {
    username: "",
    password: "",
    remember: true,
  };

  // const handleFormSubmit = async (values) => {
  //   setLoading(true);

  //   try {
  //     const response = await merchantLogin(
  //       values.username,
  //       values.password,
  //       loginAttempts
  //     );
  //     if (response.success) {
  //       const role = sessionStorage.getItem("merchantuserRole");
  //       if (role === "merchant") {
  //         navigate("/merchant-dashboard");
  //       } else {
  //         showToastError("Unauthorized access!");
  //       }
  //     } else {
  //       showToastError(response.message || "merchant Login failed");
  //     }
  //   } catch (e) {
  //     const errorMessage =
  //       e?.response?.data?.message || "An error occurred during login";
  //     showToastError(errorMessage);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  
    const handleFormSubmit = async (values) => {
      setLoading(true);
      try {
        const response = await merchantLogin(
          values.username,
          values.password,
          loginAttempts
        ); // Pass loginAttempts to login function
  
        if (response.success) {
          showToastSuccess(response.message);
          navigate(`/merchant/login-verify?username=${values.username}`);
        }
      } catch (e) {
        const errorMessage =
          e?.response?.data?.message || "An error occurred during login";
        showToastError(errorMessage);
      } finally {
        setLoading(false);
      }
    };

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <StyledRoot>
      <Card className="card">
        <Grid container>
          <Grid item sm={6} xs={12}>
            <div className="img-wrapper">
              <img
                src="/assets/images/illustrations/dreamer.svg"
                width="100%"
                alt="Merchant"
              />
            </div>
          </Grid>

          <Grid item sm={6} xs={12}>
            <ContentBox>
              <Logo />
              <Formik
                onSubmit={handleFormSubmit}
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
                      label="Merchant Username"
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
                      name="password"
                      type={showPassword ? "text" : "password"}
                      label="Merchant Password"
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
                      sx={{ mb: 1.5 }}
                    />

                    <FlexBox justifyContent="space-between">
                      <FlexBox gap={1}>
                        <Checkbox
                          size="small"
                          name="remember"
                          onChange={handleChange}
                          checked={values.remember}
                          sx={{ padding: 0 }}
                        />

                        <Paragraph>Remember Me</Paragraph>
                      </FlexBox>

                      <NavLink
                        to="/session/forgot-merchant-password"
                        style={{ color: theme.palette.primary.main }}
                      >
                        Forgot password?
                      </NavLink>
                    </FlexBox>

                    <LoadingButton
                      type="submit"
                      color="primary"
                      loading={loading}
                      variant="contained"
                      sx={{ my: 2 }}
                    >
                      Login
                    </LoadingButton>

                    <Paragraph>
                      {/* Don't have an account? */}
                      {/* <NavLink
                        to="/session/signup"
                        style={{ color: theme.palette.primary.main, marginLeft: 5 }}
                      >
                        Register
                      </NavLink> */}
                    </Paragraph>
                  </form>
                )}
              </Formik>
            </ContentBox>
          </Grid>
        </Grid>
      </Card>
    </StyledRoot>
  );
}
