import { useAuthUser } from "@/hooks/useAuthUser";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  const { authUser } = useAuthUser();

  if (!authUser) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
