import React, { createContext, useContext, useState } from "react";

const ToastContext = createContext();

export function useToast() {
  return useContext(ToastContext);
}

export default function ToastContainer() {
  const [toasts, setToasts] = useState([]);

  // attach to window so pages can call window.__showToast (simple global)
  window.__showToast = (msg, type = "info", timeout = 3000) => {
    const id = Date.now();
    setToasts((s) => [...s, { id, msg, type }]);
    setTimeout(() => {
      setToasts((s) => s.filter((t) => t.id !== id));
    }, timeout);
  };

  return (
    <div aria-live="polite" className="toast-wrapper">
      {toasts.map((t) => (
        <div key={t.id} className={`toast toast-${t.type}`} role="status">
          {t.msg}
        </div>
      ))}
    </div>
  );
}
