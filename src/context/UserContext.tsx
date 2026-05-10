import { getAuthUser } from "@/api/api";
import type { GetUserResponse, User } from "@/types/type";
import { useQuery } from "@tanstack/react-query";
import { createContext, useEffect, useState } from "react";

type UserContextType = {
  user: User | null;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
  isLoading: boolean;
};

export const UserContext = createContext<UserContextType | null>(null);

export const UserContextProvider = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  const [user, setUser] = useState<User | null>(null);

  const { data, isLoading } = useQuery<GetUserResponse>({
    queryKey: ["auth-user"],
    queryFn: getAuthUser,
    retry: false,
  });

  useEffect(() => {
    if (data?.user) {
      setUser(data.user);
    }
  }, [data]);

  const value: UserContextType = {
    user,
    setUser,
    isLoading,
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};
