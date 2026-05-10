import { getAuthUser } from "@/api/api";
import { useQuery } from "@tanstack/react-query";

export const useAuthUser = () => {
  const query = useQuery({
    queryKey: ["auth-user"],
    queryFn: getAuthUser,
    retry: false,
  });

  return {
    authUser: query.data?.user ?? null,
    isLoading: query.isLoading,
  };
};
