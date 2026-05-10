import { useAuthUser } from "@/hooks/useAuthUser";
import { Navigate } from "react-router-dom";

const PublicRoute = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  const { authUser } = useAuthUser();

  if (authUser) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

export default PublicRoute;
