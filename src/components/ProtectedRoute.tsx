import { useAuthUser } from "@/hooks/useAuthUser";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const { authUser, isLoading } = useAuthUser();

  if (isLoading) {
    return <h1>Loading...</h1>;
  }

  if (!authUser) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
