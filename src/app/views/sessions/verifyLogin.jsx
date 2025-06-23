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
import * as Yup from "yup";
import useAuth from "app/hooks/useAuth";
import {
  showToastError,
  showToastSuccess,
} from "app/components/Toast/ToastNotification";
import OtpInput from "react-otp-input";
import Logo from "app/components/Logo";
import {
  Anchor,
  AnchorWrapper,
  OtpInputInner,
  OtpSpan,
  TimerWrapper,
} from "../styles";
import { errorResolver, formatTime } from "app/utils/utils";
import { EDITBANK, RESENDOTP } from "app/auth/Constants";
import apiCall from "app/utils/apiCall";
import { useCountDownTimer } from "./countDownTimerHook";

// STYLED COMPONENTS
const FlexBox = styled(Box)(() => ({
  display: "flex",
}));

const ContentBox = styled("div")(() => ({
  height: "100%",
  maxWidth: "350px",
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

  ".button-wrapper": {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    paddingBlock: "10px",

    button: {
      marginTop: "0px!important",
      marginBottom: "0px!important",
    },
  },
}));

// form field validation schema
const validationSchema = Yup.object().shape({
  password: Yup.string()
    .min(6, "Password must be 6 character length")
    .required("Password is required!"),
  username: Yup.string().required("Username is required!"),
});

export default function JwtLogin() {
  const theme = useTheme();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [searchParams] = useSearchParams();
  const numInputs = 4;

  const { timeLeft, setTimeLeft } = useCountDownTimer();

  const [otp, setOtp] = useState("");
  const username = searchParams.get("username");

  // useEffect(() => {
  //   // Retrieve the login attempts count from localStorage
  //   const storedAttempts = localStorage.getItem("loginAttempts");
  //   if (storedAttempts) {
  //     setLoginAttempts(parseInt(storedAttempts, 10));
  //   }
  // }, []);

  const { verifyLogin } = useAuth();

  // Initial login credentials
  const initialValues = {
    username: "",
    password: "",
    remember: true,
  };

  const handleBank = () => {
    navigate(-1);
  };

  const resendOpt = async () => {
    try {
      const instance = apiCall({ useFormData: false });
      const response = await instance.post(`${RESENDOTP}`, { username }); // EDITBANK should be the edit endpoint
      showToastSuccess(response.data.message || "Otp Resent");
      setTimeLeft(120);
    } catch (error) {
      showToastError(errorResolver(error));
    }
  };

  const handleFormSubmit = async () => {
    try {
      if (otp?.length !== numInputs) return showToastError("incomplete OTP");

      setLoading(true);

      const response = await verifyLogin(username, otp);

      if (response.success) {
        const role = sessionStorage.getItem("userRole");

        if (role === "admin" || role === "user" || role === "bank") {
          navigate("/dashboard/default");
        }
      } else {
        showToastError(response.success);
      }
    } catch (e) {
      showToastError(e.message);
    } finally {
      setLoading(false);
    }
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
                alt=""
              />
            </div>
          </Grid>

          <Grid item sm={6} xs={12}>
            <ContentBox>
              <Logo />
              <h2>Enter OTP</h2>
              <OtpInput
                value={otp}
                numInputs={numInputs}
                onChange={(otp) => setOtp(otp)}
                renderSeparator={<OtpSpan />}
                renderInput={(props) => (
                  <OtpInputInner
                    {...props}
                    type="tel"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    autoComplete="one-time-code"
                  />
                )}
              />
              <TimerWrapper>{formatTime(timeLeft)}</TimerWrapper>
              <AnchorWrapper>
                Experiencing issues receiving the code?{" "}
                <Anchor disabled={!!timeLeft} onClick={() => resendOpt()}>
                  Resend code
                </Anchor>
              </AnchorWrapper>

              <div className="button-wrapper">
                <LoadingButton
                  type="submit"
                  color="primary"
                  style={{ width: "100%" }}
                  loading={loading}
                  variant="contained"
                  sx={{ my: 2 }}
                  onClick={() => handleFormSubmit()}
                >
                  Verify OTP
                </LoadingButton>
                <LoadingButton
                  type="submit"
                  color="primary"
                  style={{ width: "100%" }}
                  variant="outlined"
                  sx={{ my: 2 }}
                  onClick={() => handleBank()}
                >
                  Back
                </LoadingButton>
              </div>
            </ContentBox>
          </Grid>
        </Grid>
      </Card>
    </StyledRoot>
  );
}
