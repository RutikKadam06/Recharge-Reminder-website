import { Navigate } from "react-router-dom";

const PrivateRoute = ({ children }) => {
  return localStorage.getItem("auth") === "true" ? children : <Navigate to="/login" replace />;
};

export default PrivateRoute;
