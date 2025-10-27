import React, { createContext, useMemo } from "react";
export const ToastContext = createContext();
const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = React.useState(() => {
    return [
      {
        id: crypto.randomUUID(),
        message: "hii successfully login",
        variant: "success",
      },
      {
        id: crypto.randomUUID(),
        message: "Something Went Wrong",
        variant: "error",
      },
    ];
  });

  const createToast = React.useCallback((message, variant) => {
    const newObj = {
      id: crypto.randomUUID(),
      message,
      variant,
    };
    // const newArr = [...toasts, newObj];
    setToasts((toasts) => [...toasts, newObj]);
  }, []);

  const deleteToast = React.useCallback((id) => {
    setToasts((toasts) => toasts.filter((toast) => id !== toast.id));
  },[]);

  const value = useMemo(() => {
    return { toasts, createToast, deleteToast };
  }, [toasts, deleteToast, createToast]);

  return (
    <ToastContext.Provider value={value}>{children}</ToastContext.Provider>
  );
};

export default ToastProvider;
