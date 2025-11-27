import React from "react";

import useEscape from "../../../hooks/useEscape";

export const ToastContext = React.createContext();

function ToastProvider({ children }) {
  const [toasts, setToasts] = React.useState([]);
  useEscape(() => setToasts([]));

  const addToast = (toast) => {
    setToasts([...toasts, toast]);
  };

  const removeToast = (id) => {
    setToasts(toasts.filter((toast) => toast.id !== id));
  };

  return (
    <ToastContext value={{ toasts, addToast, removeToast }}>
      {children}
    </ToastContext>
  );
}

export default ToastProvider;
