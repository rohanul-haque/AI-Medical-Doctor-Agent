// pages/ForgotPasswordPage.tsx

import { axiosInstance } from "@/api/axiosInstance";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Label } from "@/components/ui/label";
import type { SignupRespose } from "@/types/type";
import { useMutation } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { Lock, Mail, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

type ApiError = AxiosError<{ message?: string }>;

const ForgotPasswordPage = () => {
  const [step, setStep] = useState<number>(() => {
    return Number(localStorage.getItem("forgot-step")) || 1;
  });

  const [email, setEmail] = useState<string>(() => {
    return localStorage.getItem("forgot-email") || "";
  });

  const [otp, setOtp] = useState<string>(() => {
    return localStorage.getItem("forgot-otp") || "";
  });

  const [password, setPassword] = useState<string>(() => {
    return localStorage.getItem("forgot-password") || "";
  });

  const navigate = useNavigate();

  // save to localStorage
  useEffect(() => {
    localStorage.setItem("forgot-step", String(step));
  }, [step]);

  useEffect(() => {
    localStorage.setItem("forgot-email", email);
  }, [email]);

  useEffect(() => {
    localStorage.setItem("forgot-otp", otp);
  }, [otp]);

  useEffect(() => {
    localStorage.setItem("forgot-password", password);
  }, [password]);

  // send otp
  const { mutate: sendOtpMutation, isPending: isSendingOtp } = useMutation<
    SignupRespose,
    ApiError,
    string
  >({
    mutationFn: async (email: string): Promise<SignupRespose> => {
      const { data } = await axiosInstance.post("/auth/forgot-password", {
        email,
      });

      return data;
    },

    onSuccess: (data) => {
      toast.success(data.message);

      setOtp("");
      setStep(2);
    },

    onError: (error) => {
      toast.error(error.response?.data?.message || "Failed to send OTP");
    },
  });

  // verify otp
  const { mutate: verifyOtpMutation, isPending: isVerifyingOtp } = useMutation<
    SignupRespose,
    ApiError,
    string
  >({
    mutationFn: async (otp: string): Promise<SignupRespose> => {
      const { data } = await axiosInstance.post("/auth/check-otp", {
        email,
        otp,
      });

      return data;
    },

    onSuccess: (data) => {
      toast.success(data.message);

      setStep(3);
    },

    onError: (error) => {
      toast.error(error.response?.data?.message || "Invalid OTP");
    },
  });

  // reset password
  const { mutate: resetPasswordMutation, isPending: isResetting } = useMutation<
    SignupRespose,
    ApiError,
    {
      email: string;
      otp: string;
      password: string;
    }
  >({
    mutationFn: async ({ email, otp, password }): Promise<SignupRespose> => {
      const { data } = await axiosInstance.post("/auth/reset-password", {
        email,
        otp,
        password,
      });

      return data;
    },

    onSuccess: (data) => {
      toast.success(data.message);

      setEmail("");
      setOtp("");
      setPassword("");
      setStep(1);

      // clear localStorage
      localStorage.removeItem("forgot-step");
      localStorage.removeItem("forgot-email");
      localStorage.removeItem("forgot-otp");
      localStorage.removeItem("forgot-password");

      navigate("/login");
    },

    onError: (error) => {
      toast.error(error.response?.data?.message || "Failed to reset password");
    },
  });

  // send otp handler
  const handleSendOtp = () => {
    if (isSendingOtp) return;

    const trimmedEmail = email.trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmedEmail) {
      toast.error("Email is required");
      return;
    }

    if (!emailRegex.test(trimmedEmail)) {
      toast.error("Invalid email address");
      return;
    }

    sendOtpMutation(trimmedEmail);
  };

  // verify otp handler
  const handleVerifyOtp = () => {
    if (isVerifyingOtp) return;

    if (otp.length !== 6) {
      toast.error("OTP must be 6 digits");
      return;
    }

    verifyOtpMutation(otp);
  };

  // reset password handler
  const handleResetPassword = () => {
    if (isResetting) return;

    if (!password.trim()) {
      toast.error("Password is required");
      return;
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    resetPasswordMutation({
      email,
      otp,
      password,
    });
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-5">
      <Card className="w-full max-w-md rounded-lg">
        <CardContent className="space-y-8 p-8">
          {/* heading */}
          <div className="space-y-2 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
              {step === 1 && <Mail className="h-8 w-8 text-green-600" />}

              {step === 2 && <ShieldCheck className="h-8 w-8 text-green-600" />}

              {step === 3 && <Lock className="h-8 w-8 text-green-600" />}
            </div>

            <h2 className="text-3xl font-bold text-gray-800 dark:text-white">
              Forgot Password
            </h2>

            <p className="text-sm text-gray-500 dark:text-gray-400">
              {step === 1 && "Enter your email to receive OTP"}

              {step === 2 && "Enter the OTP sent to your email"}

              {step === 3 && "Create a new secure password"}
            </p>
          </div>

          {/* step 1 */}
          {step === 1 && (
            <div className="space-y-5">
              <div className="space-y-2">
                <Label>Email Address</Label>

                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-11"
                />
              </div>

              <Button
                onClick={handleSendOtp}
                disabled={isSendingOtp}
                className="h-10 w-full bg-green-500 text-white hover:bg-green-600"
              >
                {isSendingOtp ? "Sending OTP..." : "Send OTP"}
              </Button>

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => navigate("/login")}
                  className="text-sm font-medium text-green-600 transition hover:text-green-700 hover:underline"
                >
                  Remember password? Go to login
                </button>
              </div>
            </div>
          )}

          {/* step 2 */}
          {step === 2 && (
            <div className="space-y-6">
              <p className="text-muted-foreground text-center text-sm">
                OTP sent to{" "}
                <span className="font-medium text-black dark:text-white">
                  {email}
                </span>
              </p>

              <div className="flex justify-center">
                <InputOTP
                  maxLength={6}
                  value={otp}
                  onChange={(value) => setOtp(value.replace(/\D/g, ""))}
                >
                  <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                    <InputOTPSlot index={3} />
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                  </InputOTPGroup>
                </InputOTP>
              </div>

              <Button
                onClick={handleVerifyOtp}
                disabled={isVerifyingOtp}
                className="h-10 w-full bg-green-500 text-white hover:bg-green-600"
              >
                {isVerifyingOtp ? "Verifying..." : "Verify OTP"}
              </Button>

              <Button
                variant="outline"
                onClick={handleSendOtp}
                disabled={isSendingOtp}
                className="h-11 w-full"
              >
                Resend OTP
              </Button>
            </div>
          )}

          {/* step 3 */}
          {step === 3 && (
            <div className="space-y-5">
              <div className="space-y-2">
                <Label>New Password</Label>

                <Input
                  type="password"
                  placeholder="Enter new password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-11"
                />
              </div>

              <Button
                onClick={handleResetPassword}
                disabled={isResetting}
                className="h-10 w-full bg-green-500 text-white hover:bg-green-600"
              >
                {isResetting ? "Updating..." : "Update Password"}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default ForgotPasswordPage;
