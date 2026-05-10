import { axiosInstance } from "@/api/axiosInstance";
import { assets } from "@/assets/assets";
import { useAuthUser } from "@/hooks/useAuthUser";
import type { LogoutRespose } from "@/types/type";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { LogOut, Moon, Sun } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useTheme } from "./theme-provider";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";

const DashboardHeader = () => {
  const { setTheme, theme } = useTheme();
  const { authUser, isLoading } = useAuthUser();

  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { mutate: logoutMutation, isPending: isLoggingOut } = useMutation<
    LogoutRespose,
    AxiosError<{ message?: string }>
  >({
    mutationFn: async () => {
      const { data } = await axiosInstance.post<LogoutRespose>("/auth/logout");

      return data;
    },

    onSuccess: async (data) => {
      toast.success(data.message || "Logout successful");

      queryClient.setQueryData(["auth-user"], null);

      navigate("/");
    },

    onError: (error) => {
      toast.error(
        error.response?.data?.message || error.message || "Logout failed",
      );
    },

    retry: false,
  });

  const logoutHandler = () => {
    logoutMutation();
  };

  return (
    <header className="border-b border-gray-300/60 py-4 dark:border-gray-700/60">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 lg:px-10">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img src={assets.logo} alt="logo" className="h-9 w-9" />

          <h1 className="text-xl font-semibold tracking-tight text-gray-800 md:text-2xl dark:text-gray-300">
            <span className="text-green-500">Medi</span>Voice AI
          </h1>
        </Link>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          {/* Theme Toggle */}
          {theme === "light" ? (
            <Button
              onClick={() => setTheme("dark")}
              className="cursor-pointer"
              variant="ghost"
              size="icon"
            >
              <Moon className="h-5 w-5" />
            </Button>
          ) : (
            <Button
              onClick={() => setTheme("light")}
              className="cursor-pointer"
              variant="ghost"
              size="icon"
            >
              <Sun className="h-5 w-5" />
            </Button>
          )}

          {/* Profile */}
          {!isLoading && (
            <div className="flex cursor-pointer items-center gap-2">
              <Avatar>
                <AvatarImage src={authUser?.avatar} />

                <AvatarFallback>
                  {authUser?.name?.slice(0, 2)?.toUpperCase() || "AI"}
                </AvatarFallback>
              </Avatar>
            </div>
          )}

          {/* Logout */}
          <Button
            onClick={logoutHandler}
            disabled={isLoggingOut}
            variant="ghost"
            size="icon"
          >
            <LogOut className="h-5 w-5" />
          </Button>
        </div>
      </nav>
    </header>
  );
};

export default DashboardHeader;
