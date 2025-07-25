import { createContext, useEffect, useReducer } from "react";
import axios from "axios";
// CUSTOM COMPONENT
import { MatxLoading } from "app/components";
import {
  showToastError,
  showToastSuccess,
} from "app/components/Toast/ToastNotification";
import { useNavigate } from "react-router-dom";
import apiCall from "app/utils/apiCall";
import apiCallForMerchant from "app/utils/merchantapiCall";
import {
  LOGIN,
  MERCHANTLOGIN,
  LOGINVERIFY,
  MERCHANTLOGINVERIFY,
} from "app/auth/Constants";

const initialState = {
  user: null,
  role: sessionStorage.getItem("userRole") || null,
  isInitialized: false,
  isAuthenticated: false,
};

const reducer = (state, action) => {
  switch (action.type) {
    case "INIT": {
      const { isAuthenticated, user } = action.payload;
      return { ...state, isAuthenticated, isInitialized: true, user };
    }

    case "LOGIN": {
      return {
        ...state,
        isAuthenticated: true,
        user: action.payload.user,
        role: action.payload.role,
      };
    }
    case "MERCHANTLOGIN": {
      return {
        ...state,
        isAuthenticated: true,
        user: action.payload.user,
        role: action.payload.role,
      };
    }

    case "LOGOUT": {
      return { ...state, isAuthenticated: false, user: null };
    }

    case "REGISTER": {
      const { user } = action.payload;
      return { ...state, isAuthenticated: true, user };
    }

    default:
      return state;
  }
};

const AuthContext = createContext({
  ...initialState,
  method: "JWT",
  merchantLogin: () => {},
  login: async () => {},
  logout: () => {},
  register: () => {},
});

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const navigate = useNavigate();

  const login = async (username, password, count) => {
    const instance = apiCall({ useFormData: false }); // Adjust useFormData as needed
    try {
      // const response = await instance.post(LOGIN, {
      //   username,
      //   password,
      //   count,
      // });

      const response = await axios.post(
        `${process.env.REACT_APP_BASE_URL}${LOGIN}`,
        {
          username,
          password,
          count,
        }
      );

      return { success: true, message: response?.data?.message };
    } catch (error) {
      const errorMessage = error?.response?.data?.message || "Login failed";
      showToastError(errorMessage);
      return { success: false, message: errorMessage };
    }
  };

  const merchantLogin = async (username, password, count) => {
    try {
      // const response = await instance.post(LOGIN, {
      //   username,
      //   password,
      //   count,
      // });

      const response = await axios.post(
        `${process.env.REACT_APP_BASE_URL}${MERCHANTLOGIN}`,
        {
          username,
          password,
          count,
        }
      );

      return { success: true, message: response?.data?.message };
    } catch (error) {
      const errorMessage = error?.response?.data?.message || "Login failed";
      showToastError(errorMessage);
      return { success: false, message: errorMessage };
    }
  };

  const verifyLogin = async (username, otp) => {
    const instance = apiCall({ useFormData: false }); // Adjust useFormData as needed
    try {
      const response = await instance.post(LOGINVERIFY, {
        username,
        otp,
      });

      const {
        token,
        role,
        usertype,
        message,
        fullname,
        email,
        phonenumber,
        instant_settlement,
      } = response.data;

      // Save token and user info to session storage
      sessionStorage.setItem("token", token);
      sessionStorage.setItem("userRole", role);
      localStorage.setItem("userRole", role);
      sessionStorage.setItem("userType", usertype);
      sessionStorage.setItem("userName", username);
      sessionStorage.setItem("fullName", fullname);
      sessionStorage.setItem("phonenumber", phonenumber);
      sessionStorage.setItem("email", email);

      // Store the username
      dispatch({ type: "LOGIN", payload: { role, usertype, username } });
      showToastSuccess(message || "Login successful");

      return { success: true, role }; // Return the role for further navigation handling
    } catch (error) {
      const errorMessage = error?.response?.data?.message || "Login failed";
      showToastError(errorMessage);
      return { success: false, error: errorMessage };
      // Return the error for handling in JwtLogin
    }
  };

  const verifyMerchantLogin = async (username, otp) => {
    const instance = apiCall({ useFormData: false }); // Adjust useFormData as needed
    try {
      const response = await instance.post(MERCHANTLOGINVERIFY, {
        username,
        otp,
      });

      const { token, role, usertype, message, instant_settlement } =
        response.data;

      // Save token and user info to session storage
      sessionStorage.setItem("token", token);
      sessionStorage.setItem("merchantuserRole", role);
      sessionStorage.setItem("userRole", role);
      sessionStorage.setItem("merchantuserType", usertype);
      sessionStorage.setItem("merchantuserName", username);
      sessionStorage.setItem("isInstantSettlement", instant_settlement);

      // Store the username
      dispatch({
        type: "MERCHANTLOGIN",
        payload: { role, usertype, username },
      });
      showToastSuccess(message || "Login successful");

      return { success: true, role }; // Return the role for further navigation handling
    } catch (error) {
      const errorMessage = error?.response?.data?.message || "Login failed";
      showToastError(errorMessage);
      return { success: false, error: errorMessage };
      // Return the error for handling in JwtLogin
    }
  };

  // const merchantLogin = async (username, password, count) => {
  //   const instance = apiCallForMerchant({ useFormData: false }); // Adjust useFormData as needed
  //   try {
  //     const response = await instance.post(MERCHANTLOGIN, {
  //       username,
  //       password,
  //       count,
  //     });
  //     const { token, role, usertype, message } = response.data;

  //     // Save token and user info to session storage
  //     sessionStorage.setItem("merchanttoken", token);
  //     sessionStorage.setItem("merchantuserRole", role);
  //     sessionStorage.setItem("merchantuserType", usertype);
  //     sessionStorage.setItem("merchantuserName", username);

  //     // Store the username

  //     dispatch({
  //       type: "MERCHANTLOGIN",
  //       payload: { role, usertype, username },
  //     });
  //     showToastSuccess(message || "Login successful");

  //     return { success: true, role }; // Return the role for further navigation handling
  //   } catch (error) {
  //     const errorMessage = error?.response?.data?.message || "Login failed";
  //     showToastError(errorMessage);
  //     return { success: false, error: errorMessage };
  //     // Return the error for handling in JwtLogin
  //   }
  // };

  const register = async (username, password) => {
    const response = await axios.post("/api/auth/register", {
      username,
      password,
    });
    const { user } = response.data;

    dispatch({ type: "REGISTER", payload: { user } });
  };

  const logout = (
    message = "Your session has expired. Please log in again."
  ) => {
    // Dispatch the logout action to reset the authentication state
    dispatch({ type: "LOGOUT" });

    // Show a notification
    // showToastError(message);

    // Navigate based on user role
    const userRole =
      sessionStorage.getItem("userRole") ||
      sessionStorage.getItem("merchantuserRole");

    if (userRole === "merchant") {
      sessionStorage.removeItem("merchanttoken");
      sessionStorage.removeItem("merchantuserRole");
      sessionStorage.removeItem("merchantuserType");
      sessionStorage.removeItem("merchantuserName");
      sessionStorage.removeItem("merchantfullName");
      sessionStorage.removeItem("isInstantSettlement");

      navigate("/merchant/login");
    } else {
      // Clear all session storage items related to both users and merchants
      sessionStorage.removeItem("token");
      sessionStorage.removeItem("userRole");
      sessionStorage.removeItem("userType");
      sessionStorage.removeItem("userName");
      sessionStorage.removeItem("fullName");
      navigate("/");
    }
  };

  useEffect(() => {
    const interceptor = axios.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response && error.response.status === 401) {
          logout();
        }
        return Promise.reject(error);
      }
    );

    return () => {
      axios.interceptors.response.eject(interceptor);
    };
  }, []);

  useEffect(() => {
    const initializeAuth = () => {
      const token =
        sessionStorage.getItem("token") ||
        sessionStorage.getItem("merchanttoken");
      if (token) {
        const userRole =
          sessionStorage.getItem("userRole") ||
          sessionStorage.getItem("merchantuserRole");
        const userType =
          sessionStorage.getItem("userType") ||
          sessionStorage.getItem("merchantuserType");
        const username =
          sessionStorage.getItem("userName") ||
          sessionStorage.getItem("merchantuserName");
        dispatch({
          type: "INIT",
          payload: {
            isAuthenticated: true,
            user: { role: userRole, usertype: userType, username },
          },
        });
      } else {
        dispatch({
          type: "INIT",
          payload: { isAuthenticated: false, user: null },
        });
      }
    };

    initializeAuth();
  }, []);

  // SHOW LOADER
  if (!state.isInitialized) return <MatxLoading />;

  return (
    <AuthContext.Provider
      value={{
        ...state,
        method: "JWT",
        login,
        verifyLogin,
        merchantLogin,
        logout,
        register,
        verifyMerchantLogin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
