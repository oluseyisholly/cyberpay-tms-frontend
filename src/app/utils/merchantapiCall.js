import axios from "axios";

export const apiCallForMerchant = ({ useFormData }) => {
  const instance = axios.create({
    baseURL: process.env.REACT_APP_BASE_URL,
  });

  // Set up axios request interceptors
  instance.interceptors.request.use(
    function (config) {
      const merchantToken = sessionStorage.getItem("merchanttoken");

      // Set the headers only if merchantToken exists
      config.headers = {
        ...config.headers, // Preserve any existing headers
        Authorization: merchantToken ? `Bearer ${merchantToken}` : "", // Add Authorization header only if token exists
        Accept: "application/json",
        "Content-Type": useFormData ? 'multipart/form-data' : "application/json",
        "X-XSS-Protection": "1; mode=block",
        "Cross-Origin-Embedder-Policy": "require-corp",
        "X-Frame-Options": "SAMEORIGIN",
        "X-Content-Type-Options": "nosniff",
        "Strict-Transport-Security": "max-age=31536000",
        "Cache-Control": "no-cache",
        Pragma: "no-cache",
        // Additional security headers can be added as needed
      };

      return config;
    },
    function (error) {
      return Promise.reject(error);
    }
  );

  // Axios Response Interceptor
  instance.interceptors.response.use(
    function (response) {
      return response;
    },
    function (error) {
      // Check for offline status
      if (updateOnlineStatus() === "offline") {
        error = {
          message: "You are currently offline. Kindly turn on your network or try again",
        };
        return Promise.reject(error);
      }

      // Handle 401 Unauthorized status for merchant token
      if (error?.response?.status === 401) {
        sessionStorage.removeItem("merchanttoken");  // Remove merchant token on unauthorized access
        window.location.replace("/merchant-login");  // Redirect merchant to login page
      }

      // Handle other status codes (e.g., 403, 500) and show a meaningful message
      if (error?.response?.status === 403) {
        error.message = "Access denied. You do not have permission to access this resource.";
      } else if (error?.response?.status === 500) {
        error.message = "Server error. Please try again later.";
      }

      return Promise.reject(error);
    }
  );

  function updateOnlineStatus() {
    return navigator.onLine ? "online" : "offline";
  }

  window.addEventListener("offline", updateOnlineStatus);
  window.addEventListener("online", updateOnlineStatus);

  return instance;
};

export default apiCallForMerchant;
