import { axiosInstance } from "@/api/axiosInstance";
import DashboardHeader from "@/components/DashboardHeader";
import Sidebar from "@/components/Sidebar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuthUser } from "@/hooks/useAuthUser";
import type { SignupRespose } from "@/types/type";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { useEffect, useState, type ChangeEvent } from "react";
import { toast } from "sonner";

type UpdateProfilePayload = {
  avatar: File | null;
  name: string;
  password: string;
};

const SettingPage = () => {
  const [avatar, setAvatar] = useState<File | null>(null);
  const [name, setName] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [fileKey, setFileKey] = useState<number>(0);

  const { authUser } = useAuthUser();

  const queryClient = useQueryClient();

  useEffect(() => {
    if (authUser?.name) {
      setName(authUser.name);
    }
  }, [authUser]);

  const { mutate: updateProfileMutation, isPending } = useMutation<
    SignupRespose,
    AxiosError<{ message?: string }>,
    UpdateProfilePayload
  >({
    mutationFn: async ({
      avatar,
      name,
      password,
    }: UpdateProfilePayload): Promise<SignupRespose> => {
      const formData = new FormData();

      if (avatar) {
        formData.append("avatar", avatar);
      }

      if (name.trim()) {
        formData.append("name", name.trim());
      }

      if (password.trim()) {
        formData.append("password", password.trim());
      }

      const { data } = await axiosInstance.put(
        "/auth/update-profile",
        formData,
      );

      return data;
    },

    onSuccess: (data) => {
      setAvatar(null);
      setPassword("");
      setFileKey((prev) => prev + 1);

      queryClient.invalidateQueries({
        queryKey: ["auth-user"],
      });

      toast.success(data.message);
    },

    onError: (error) => {
      toast.error(error?.response?.data?.message || "Profile update failed");
    },

    retry: false,
  });

  const updateProfileHandler = () => {
    if (!avatar && name.trim() === authUser?.name && !password.trim()) {
      toast.error("Please change something first");
      return;
    }

    if (password && password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    updateProfileMutation({
      avatar,
      name,
      password,
    });
  };

  return (
    <>
      <DashboardHeader />

      <div className="mx-auto flex max-w-7xl flex-col px-5 md:flex-row">
        <Sidebar />

        <div className="flex-1 border-t pt-3 lg:border-l lg:p-8">
          <div className="max-w-3xl">
            {/* heading */}
            <div className="mb-8">
              <h2 className="text-3xl font-bold tracking-tight text-gray-800 dark:text-white">
                Settings
              </h2>

              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                Manage your profile information and account settings.
              </p>
            </div>

            {/* settings card */}
            <Card className="overflow-hidden rounded-md">
              <CardContent className="space-y-8">
                {/* profile section */}
                <div className="flex flex-col items-start gap-5 border-b pb-6 sm:flex-row sm:items-center">
                  <div className="relative">
                    <img
                      className="h-24 w-24 rounded-full border-4 border-white object-cover shadow-md dark:border-gray-800"
                      src={authUser?.avatar || "/avatar.png"}
                      alt={authUser?.name || "User Avatar"}
                    />

                    <div className="absolute -right-1 -bottom-1 rounded-full bg-green-500 p-2 shadow">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15.232 5.232l3.536 3.536M9 11l6-6 3 3-6 6H9v-3z"
                        />
                      </svg>
                    </div>
                  </div>

                  <div className="flex-1 space-y-3">
                    <Label className="mb-2 block text-sm font-medium">
                      Change Profile Picture
                    </Label>

                    <Input
                      key={fileKey}
                      type="file"
                      accept="image/*"
                      onChange={(e: ChangeEvent<HTMLInputElement>) => {
                        setAvatar(e.target.files?.[0] || null);
                      }}
                      className="cursor-pointer"
                    />
                  </div>
                </div>

                {/* form */}
                <div className="grid gap-6">
                  <div className="grid gap-2">
                    <Label>Name</Label>

                    <Input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="h-11"
                    />
                  </div>

                  <div className="grid gap-2">
                    <Label>Email</Label>

                    <Input
                      type="email"
                      value={authUser?.email || ""}
                      readOnly
                      className="h-11 cursor-not-allowed bg-gray-100 dark:bg-gray-800"
                    />
                  </div>

                  <div className="grid gap-2">
                    <Label>New Password</Label>

                    <Input
                      type="password"
                      placeholder="Enter new password"
                      className="h-11"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                </div>

                {/* button */}
                <Button
                  size="lg"
                  onClick={updateProfileHandler}
                  disabled={isPending}
                  className="bg-green-500 px-8 py-2 text-white hover:bg-green-600"
                >
                  {isPending ? "Saving..." : "Save Changes"}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
};

export default SettingPage;
