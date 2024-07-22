import { createContext, useEffect, useReducer } from "react";
import axios from "axios";
import { LOGIN } from "app/auth/Constants";
// CUSTOM COMPONENT
import { MatxLoading } from "app/components";
import { showToastError, showToastSuccess } from "app/components/Toast/ToastNotification";

const initialState = {
  user: null,
  isInitialized: false,
  isAuthenticated: false
};

const reducer = (state, action) => {
  switch (action.type) {
    case "INIT": {
      const { isAuthenticated, user } = action.payload;
      return { ...state, isAuthenticated, isInitialized: true, user };
    }

    case "LOGIN": {
      return { ...state, isAuthenticated: true, user: action.payload.user };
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
  login: () => {},
  logout: () => {},
  register: () => {}
});

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const login = async (username, password, count) => {
    try {
      const response = await axios.post(LOGIN, { username, password, count });
      const { token, role, usertype, message } = response.data;
  
      // Save token and user info to session storage
      sessionStorage.setItem("token", token);
      sessionStorage.setItem("userRole", role);
      sessionStorage.setItem("userType", usertype);
      sessionStorage.setItem("userName", username); // Store the username
  
      dispatch({ type: "LOGIN", payload: { role, usertype } });
      showToastSuccess(message || "Login successful");
  
      return { success: true, role }; // Return the role for further navigation handling
    } catch (error) {
      const errorMessage = error?.response?.data?.message || "Login failed";
      showToastError(errorMessage);
      return { success: false, error: errorMessage }; // Return the error for handling in JwtLogin
    }
  };
  

  const register = async (username, password) => {
    const response = await axios.post("/api/auth/register", { username, password });
    const { user } = response.data;

    dispatch({ type: "REGISTER", payload: { user } });
  };

  const logout = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("userRole");
    sessionStorage.removeItem("userType");
    dispatch({ type: "LOGOUT" });
  };

  useEffect(() => {
    (async () => {
      try {
        const { data } = await axios.get("/api/auth/profile");
        dispatch({ type: "INIT", payload: { isAuthenticated: true, user: data.user } });
      } catch (err) {
        console.error(err);
        dispatch({ type: "INIT", payload: { isAuthenticated: false, user: null } });
      }
    })();
  }, []);

  // SHOW LOADER
  if (!state.isInitialized) return <MatxLoading />;

  return (
    <AuthContext.Provider value={{ ...state, method: "JWT", login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
