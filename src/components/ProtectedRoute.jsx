import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { isAuthenticated } from "../utils/auth";

export default function ProtectedRoute({ children }) {
  const auth = isAuthenticated();
  const location = useLocation();
 if (!auth) {
  // show consistent error message and redirect to login
  window.__showToast?.("Your session has expired — please log in again.", "error");
  return <Navigate to="/auth/login" state={{ from: location }} replace />;
}

  return children;
}
