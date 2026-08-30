import { Navigate, Outlet } from "react-router-dom";

const PublicRoute = () => {
  const username = sessionStorage.getItem("username");
  const password = sessionStorage.getItem("password");

  if (username && password) {
    return <Navigate to="/home" replace />;
  }

  return <Outlet />;
};

export default PublicRoute;
