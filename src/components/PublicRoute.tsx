import { useAuthUser } from "@/hooks/useAuthUser";
import { Navigate } from "react-router-dom";

const PublicRoute = ({ children }) => {
  const { authUser, isLoading } = useAuthUser();

  if (isLoading) {
    return <h1>Loading...</h1>;
  }

  if (authUser) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

export default PublicRoute;
