import { login } from "@/api/api";
import { assets } from "@/assets/assets";
import { Button } from "@/components/ui/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Label } from "@/components/ui/label";
import type { LoginRespose } from "@/types/type";
import { QueryClient, useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { Lock, Mail } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";

const LoginPage = () => {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const navigate = useNavigate();
  const queryClient = new QueryClient();

  // login mutation
  const { mutate: loginMutation, isPending } = useMutation<
    LoginRespose,
    AxiosError<{ message?: string }>,
    { email: string; password: string }
  >({
    mutationFn: login,
    retry: false,

    onSuccess: (data) => {
      setEmail("");
      setPassword("");
      queryClient.invalidateQueries({ queryKey: ["auth-user"] });

      toast.success(data.message);

      if (data.success) navigate("/dashboard");
    },

    onError: (error) => {
      toast.error(
        error.response?.data?.message || error.message || "Login failed",
      );
    },
  });

  // login handler
  const loginHandler = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    loginMutation({ email, password });
  };

  return (
    <div className="mx-5 flex min-h-screen items-center justify-center bg-white px-4 py-10 md:mx-0 md:py-0 dark:bg-gray-950">
      <div className="mx-auto grid w-full max-w-5xl overflow-hidden rounded-2xl border border-gray-200 bg-white md:grid-cols-2 dark:border-gray-800 dark:bg-gray-900">
        {/* Illustration */}
        <div className="hidden items-center justify-center bg-gray-50 p-8 md:flex dark:bg-gray-800">
          <img
            src={assets.login_illustration}
            alt="Login Illustration"
            className="h-auto w-full max-w-md"
          />
        </div>

        {/* Form */}
        <div className="p-6 sm:p-8 md:p-10">
          <h1 className="text-2xl font-bold text-gray-900 md:text-3xl dark:text-white">
            Login to your <span className="text-green-500">MediVoice AI</span>{" "}
            account
          </h1>

          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Enter your email and password to continue
          </p>

          <form onSubmit={loginHandler} className="mt-8 space-y-4">
            {/* Email */}
            <div className="space-y-2">
              <Label>Email</Label>
              <InputGroup>
                <InputGroupInput
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <InputGroupAddon>
                  <Mail size={18} />
                </InputGroupAddon>
              </InputGroup>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <Label>Password</Label>
              <InputGroup>
                <InputGroupInput
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                />
                <InputGroupAddon>
                  <Lock size={18} />
                </InputGroupAddon>
              </InputGroup>
            </div>

            {/* Forgot Password */}
            <div className="flex justify-end text-sm">
              <Link
                to="/forgot-password"
                className="text-green-600 transition hover:underline"
              >
                Forgot password?
              </Link>
            </div>

            {/* Button */}
            <Button
              size="lg"
              disabled={isPending}
              type="submit"
              className="w-full bg-green-500 hover:bg-green-600"
            >
              {isPending ? "Logging in..." : "Login"}
            </Button>
          </form>

          {/* Signup */}
          <p className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
            Don’t have an account?{" "}
            <Link
              to="/signup"
              className="font-medium text-green-600 hover:underline"
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
