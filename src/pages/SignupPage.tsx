import { signup } from "@/api/api";
import { assets } from "@/assets/assets";
import { Button } from "@/components/ui/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Label } from "@/components/ui/label";
import type { SignupRespose } from "@/types/type";
import { QueryClient, useMutation } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { Lock, Mail, User, UserRound } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
const SignupPage = () => {
  const [avatar, setAvatar] = useState<File | null>(null);
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const navigate = useNavigate();
  const queryClient = new QueryClient();

  // signup mutation
  const { mutate: signupMutation, isPending } = useMutation<
    SignupRespose,
    AxiosError<{ message?: string }>,
    { avatar: File | null; name: string; email: string; password: string }
  >({
    mutationFn: signup,
    retry: false,

    onSuccess: (data) => {
      setAvatar(null);
      setName("");
      setEmail("");
      setPassword("");

      toast.success(data.message);

      queryClient.invalidateQueries({ queryKey: ["auth-user"] });

      if (data.success) {
        navigate("/dashboard");
      }
    },

    onError: (error) => {
      toast.error(
        error.response?.data?.message || error.message || "Signup failed",
      );
    },
  });

  // signup handler
  const signupHandler = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    signupMutation({ avatar, name, email, password });
  };

  return (
    <section className="mx-5 flex min-h-screen items-center justify-center bg-white px-4 py-10 md:mx-0 md:py-0 dark:bg-gray-950">
      <div className="mx-auto grid w-full max-w-5xl overflow-hidden rounded-2xl border border-gray-200 bg-white md:grid-cols-2 dark:border-gray-800 dark:bg-gray-900">
        {/* Form */}
        <div className="p-6 sm:p-8 md:p-10">
          <h1 className="text-2xl font-bold text-gray-900 md:text-3xl dark:text-white">
            Create your <span className="text-green-500">MediVoice AI</span>{" "}
            account
          </h1>

          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Fill in your details to get started
          </p>

          <form onSubmit={signupHandler} className="mt-8 space-y-5">
            {/* Profile */}
            <div className="space-y-2">
              <Label>Profile Picture</Label>
              <InputGroup>
                <InputGroupInput
                  type="file"
                  accept=".jpg, .jpeg, .png"
                  onChange={(e) => {
                    const file = e.target.files?.[0] || null;
                    setAvatar(file);
                  }}
                  required
                />
                <InputGroupAddon>
                  <UserRound size={18} />
                </InputGroupAddon>
              </InputGroup>
            </div>

            {/* Name */}
            <div className="space-y-2">
              <Label>Full Name</Label>
              <InputGroup>
                <InputGroupInput
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  type="text"
                  placeholder="John Doe"
                  required
                />
                <InputGroupAddon>
                  <User size={18} />
                </InputGroupAddon>
              </InputGroup>
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label>Email</Label>
              <InputGroup>
                <InputGroupInput
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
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

            {/* Submit */}
            <Button
              size="lg"
              disabled={isPending}
              className="w-full bg-green-500 hover:bg-green-600"
            >
              {isPending ? "Creating..." : "Create Account"}
            </Button>
          </form>

          {/* Login */}
          <p className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-medium text-green-600 hover:underline"
            >
              Login
            </Link>
          </p>
        </div>

        {/* Illustration */}
        <div className="hidden items-center justify-center bg-gray-50 p-8 md:flex dark:bg-gray-800">
          <img
            src={assets.signup_illustration}
            alt="Signup Illustration"
            className="h-auto w-full max-w-md"
          />
        </div>
      </div>
    </section>
  );
};

export default SignupPage;
