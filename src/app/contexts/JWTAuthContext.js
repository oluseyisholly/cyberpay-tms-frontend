import { createContext, useEffect, useReducer } from "react";
import axios from "axios";
import { LOGIN } from "app/auth/Constants";
// CUSTOM COMPONENT
import { MatxLoading } from "app/components";
import { showToastError, showToastSuccess } from "app/components/Toast/ToastNotification";
import { useNavigate } from "react-router-dom";
import apiCall from "app/utils/apiCall";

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
  const navigate = useNavigate();

  const login = async (username, password, count) => {
    const instance = apiCall({ useFormData: false }); // Adjust useFormData as needed
    try {
      const response = await instance.post('/users/login', { username, password, count });
      const { token, role, usertype, message, fullname } = response.data;
  
      // Save token and user info to session storage
      sessionStorage.setItem("token", token);
      sessionStorage.setItem("userRole", role);
      sessionStorage.setItem("userType", usertype);
      sessionStorage.setItem("userName", username); 
      sessionStorage.setItem("fullName", fullname); 

      // Store the username
      
  
      dispatch({ type: "LOGIN", payload: { role, usertype, username } });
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

  const logout = (message = "Your session has expired. Please log in again.") => {
    sessionStorage.clear();
    dispatch({ type: "LOGOUT" });
    showToastError(message);  // Add this line to show a notification
    navigate("/");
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
      const token = sessionStorage.getItem("token");
      if (token) {
        const userRole = sessionStorage.getItem("userRole");
        const userType = sessionStorage.getItem("userType");
        const username = sessionStorage.getItem("userName");
        dispatch({
          type: "INIT",
          payload: {
            isAuthenticated: true,
            user: { role: userRole, usertype: userType, username  }
          }
        });
        
      } else {
        dispatch({
          type: "INIT",
          payload: { isAuthenticated: false, user: null }
        });
      }
    };

    initializeAuth();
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
