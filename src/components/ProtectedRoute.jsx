import { Navigate } from "react-router-dom";
import { isAuthenticated, getRole } from "../utils/auth";

function ProtectedRoute({ children, allowedRoles }) {
  // not logged in
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }

  // role not allowed
  if (allowedRoles && !allowedRoles.includes(getRole())) {
    return <Navigate to="/login" replace />;
  }

  // access granted
  return children;
}

export default ProtectedRoute;
