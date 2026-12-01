"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import {
  Eye,
  EyeOff,
  Loader2,
  Mail,
  Lock,
  UserRound,
  ArrowRight,
} from "lucide-react";

type AuthMode = "signin" | "signup";

export default function AuthForm() {
  const router = useRouter();

  const [mode, setMode] = useState<AuthMode>("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function changeMode(nextMode: AuthMode) {
    setMode(nextMode);
    setError("");
    setSuccess("");
    setPassword("");
    setConfirmPassword("");
  }

  function validateForm() {
    if (mode === "signup" && !name.trim()) {
      setError("Please enter your full name.");
      return false;
    }

    if (!email.trim()) {
      setError("Please enter your email address.");
      return false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return false;
    }

    if (!password) {
      setError("Please enter your password.");
      return false;
    }

    if (mode === "signup") {
      if (password.length < 8) {
        setError("Your password must be at least 8 characters long.");
        return false;
      }

      if (password !== confirmPassword) {
        setError("Your passwords do not match.");
        return false;
      }
    }

    return true;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      if (mode === "signup") {
        const response = await fetch("/api/auth/register", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim().toLowerCase(),
            password,
          }),
        });

        const data = await response.json();

        if (!response.ok) {
          setError(data.error || "Unable to create your account.");
          return;
        }

        setSuccess("Your account has been created. Please sign in.");

        setMode("signin");
        setPassword("");
        setConfirmPassword("");
        setName("");
        return;
      }

      const result = await signIn("credentials", {
        email: email.trim().toLowerCase(),
        password,
        redirect: false,
      });

      if (!result || result.error) {
        setError("Invalid email or password. Please try again.");
        return;
      }

      router.push("/");
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogleSignIn() {
    setLoading(true);
    setError("");

    try {
      await signIn("google", {
        redirectTo: "/",
      });
    } catch {
      setError("Unable to connect to Google. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="w-full">
      {/* Tabs */}
      <div className="mb-8 grid grid-cols-2 border-b border-[#E8E0D2]">
        <button
          type="button"
          onClick={() => changeMode("signin")}
          className={`relative py-4 text-sm tracking-wide transition-colors ${
            mode === "signin"
              ? "font-medium text-[#211C16]"
              : "text-[#8B8175] hover:text-[#211C16]"
          }`}
        >
          Sign In
          {mode === "signin" && (
            <span className="absolute bottom-0 left-0 h-[2px] w-full bg-[#B8945C]" />
          )}
        </button>

        <button
          type="button"
          onClick={() => changeMode("signup")}
          className={`relative py-4 text-sm tracking-wide transition-colors ${
            mode === "signup"
              ? "font-medium text-[#211C16]"
              : "text-[#8B8175] hover:text-[#211C16]"
          }`}
        >
          Create Account
          {mode === "signup" && (
            <span className="absolute bottom-0 left-0 h-[2px] w-full bg-[#B8945C]" />
          )}
        </button>
      </div>

      {/* Heading */}
      <div className="mb-8">
        <p className="mb-3 text-[10px] uppercase tracking-[0.3em] text-[#B8945C]">
          Arabian Perfumes
        </p>

        <h2 className="font-serif text-3xl font-light tracking-tight text-[#211C16]">
          {mode === "signin" ? "Welcome Back" : "Create Your Account"}
        </h2>

        <p className="mt-3 text-sm leading-6 text-[#777066]">
          {mode === "signin"
            ? "Sign in to continue your fragrance journey."
            : "Join us and discover your signature fragrance."}
        </p>
      </div>

      {/* Feedback */}
      {error && (
        <div
          role="alert"
          className="mb-5 border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      {success && (
        <div
          role="status"
          className="mb-5 border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700"
        >
          {success}
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        {mode === "signup" && (
          <div>
            <label
              htmlFor="auth-name"
              className="mb-2 block text-xs tracking-wide text-[#5F574D]"
            >
              Full Name
            </label>

            <div className="relative">
              <UserRound
                size={17}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A19482]"
              />

              <input
                id="auth-name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Your full name"
                disabled={loading}
                className="w-full border border-[#E5DDD0] bg-[#FFFDF9] py-3.5 pl-12 pr-4 text-sm text-[#211C16] outline-none transition focus:border-[#B8945C] disabled:opacity-60"
              />
            </div>
          </div>
        )}

        {/* Email */}
        <div>
          <label
            htmlFor="auth-email"
            className="mb-2 block text-xs tracking-wide text-[#5F574D]"
          >
            Email Address
          </label>

          <div className="relative">
            <Mail
              size={17}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A19482]"
            />

            <input
              id="auth-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              disabled={loading}
              className="w-full border border-[#E5DDD0] bg-[#FFFDF9] py-3.5 pl-12 pr-4 text-sm text-[#211C16] outline-none transition focus:border-[#B8945C] disabled:opacity-60"
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <label
            htmlFor="auth-password"
            className="mb-2 block text-xs tracking-wide text-[#5F574D]"
          >
            Password
          </label>

          <div className="relative">
            <Lock
              size={17}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A19482]"
            />

            <input
              id="auth-password"
              type={showPassword ? "text" : "password"}
              autoComplete={
                mode === "signin" ? "current-password" : "new-password"
              }
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter your password"
              disabled={loading}
              className="w-full border border-[#E5DDD0] bg-[#FFFDF9] py-3.5 pl-12 pr-12 text-sm text-[#211C16] outline-none transition focus:border-[#B8945C] disabled:opacity-60"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[#A19482] transition hover:text-[#211C16]"
            >
              {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>
        </div>

        {/* Confirm Password */}
        {mode === "signup" && (
          <div>
            <label
              htmlFor="auth-confirm-password"
              className="mb-2 block text-xs tracking-wide text-[#5F574D]"
            >
              Confirm Password
            </label>

            <div className="relative">
              <Lock
                size={17}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A19482]"
              />

              <input
                id="auth-confirm-password"
                type={showConfirmPassword ? "text" : "password"}
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                placeholder="Confirm your password"
                disabled={loading}
                className="w-full border border-[#E5DDD0] bg-[#FFFDF9] py-3.5 pl-12 pr-12 text-sm text-[#211C16] outline-none transition focus:border-[#B8945C] disabled:opacity-60"
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
                aria-label={
                  showConfirmPassword
                    ? "Hide confirm password"
                    : "Show confirm password"
                }
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#A19482] transition hover:text-[#211C16]"
              >
                {showConfirmPassword ? (
                  <EyeOff size={17} />
                ) : (
                  <Eye size={17} />
                )}
              </button>
            </div>
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="group flex w-full items-center justify-center gap-3 bg-[#211C16] px-6 py-4 text-sm tracking-wide text-[#F5F1E8] transition duration-300 hover:bg-[#3A3025] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 size={17} className="animate-spin" />
              Please wait...
            </>
          ) : (
            <>
              {mode === "signin" ? "Sign In" : "Create Account"}
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </>
          )}
        </button>
      </form>

      {/* Divider */}
      <div className="my-7 flex items-center gap-4">
        <div className="h-px flex-1 bg-[#E8E0D2]" />
        <span className="text-[10px] uppercase tracking-[0.2em] text-[#A19482]">
          or continue with
        </span>
        <div className="h-px flex-1 bg-[#E8E0D2]" />
      </div>

      {/* Google Sign In */}
      <button
        type="button"
        onClick={handleGoogleSignIn}
        disabled={loading}
        className="flex w-full items-center justify-center gap-3 border border-[#E5DDD0] bg-[#FFFDF9] px-6 py-3.5 text-sm text-[#3C4043] transition hover:border-[#B8945C] hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
      >
        <img
          src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
          alt="Google"
          className="h-5 w-5"
          referrerPolicy="no-referrer"
        />

        <span>Continue with Google</span>
      </button>

      {/* Spacing */}
      <div className="h-2" />

      {/* Mode Switch */}
      <p className="text-center text-sm text-[#777066]">
        {mode === "signin" ? (
          <>
            Don't have an account?{" "}
            <button
              type="button"
              onClick={() => changeMode("signup")}
              className="font-medium text-[#8A6B3E] transition hover:text-[#211C16]"
            >
              Create one
            </button>
          </>
        ) : (
          <>
            Already have an account?{" "}
            <button
              type="button"
              onClick={() => changeMode("signin")}
              className="font-medium text-[#8A6B3E] transition hover:text-[#211C16]"
            >
              Sign in
            </button>
          </>
        )}
      </p>
    </div>
  );
}