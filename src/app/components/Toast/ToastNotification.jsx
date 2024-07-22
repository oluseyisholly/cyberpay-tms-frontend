// src/components/ToastNotification.js
import React from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Custom Toast Notification Component
const ToastNotification = () => {
  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
    </>
  );
};

// Helper functions to show different types of toasts
export const showToastSuccess = (message) => {
  toast.success(message);
};

export const showToastError = (message) => {
  toast.error(message);
};

export const showToastInfo = (message) => {
  toast.info(message);
};

export const showToastWarning = (message) => {
  toast.warn(message);
};

export default ToastNotification;
