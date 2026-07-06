import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  isSupabaseConfigured,
  supabase,
  supabaseConfigError,
} from "../../backend/supabase/supabaseClient";

export default function SignupForm() {
  const navigate = useNavigate();

  const [isVisible, setIsVisible] = useState(false);
  const [isConfirmVisible, setIsConfirmVisible] = useState(false);

  const [loading, setLoading] = useState(false);

  const [errorMsg, setErrorMsg] = useState<string | null>(
    isSupabaseConfigured ? null : supabaseConfigError
  );
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const toggleVisibility = () => {
    setIsVisible((prev) => !prev);
  };

  const toggleConfirmVisibility = () => {
    setIsConfirmVisible((prev) => !prev);
  };

  useEffect(() => {
    if (!isSupabaseConfigured) {
      return;
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        navigate("/dashboard");
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) {
        navigate("/dashboard");
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const handleGoogleSignIn = async (
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    e.preventDefault();

    setErrorMsg(null);

    if (!isSupabaseConfigured) {
      setErrorMsg(supabaseConfigError);
      return;
    }

    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/dashboard`,
      },
    });

    if (error) {
      setErrorMsg(error.message);
      return;
    }

    if (data?.url) {
      window.location.href = data.url;
    }
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setLoading(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!isSupabaseConfigured) {
      setLoading(false);
      setErrorMsg(supabaseConfigError);
      return;
    }

    const formData = new FormData(e.currentTarget);

    const fullName = formData.get("fullname") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const confirmPassword = formData.get(
      "confirmPassword"
    ) as string;

    if (password !== confirmPassword) {
      setLoading(false);
      setErrorMsg("Passwords do not match.");
      return;
    }

    if (password.length < 6) {
      setLoading(false);
      setErrorMsg(
        "Password must contain at least 6 characters."
      );
      return;
    }

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/dashboard`,
        data: {
          full_name: fullName,
        },
      },
    });

    setLoading(false);

    if (error) {
      setErrorMsg(error.message);
      return;
    }

    setSuccessMsg(
      "Account created successfully! Please check your email to verify your account."
    );

    e.currentTarget.reset();
  };

  return (
    <main className="px-4 md:px-8 min-h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-neutral-900 transition-colors duration-200">
      <div className="py-4 max-w-md w-full">
        <div className="flex flex-shrink-0 items-center justify-center mb-8">
          <Link
            className="flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-md p-1"
            to="/"
          >
            <img
              className="h-9 w-auto"
              src="https://www.svgrepo.com/show/499831/target.svg"
              loading="lazy"
              width="32"
              height="32"
              alt="Logo"
            />

            <span className="text-xl font-bold text-gray-900 dark:text-neutral-50 tracking-tight">
              Spendee;)
            </span>
          </Link>
        </div>

        <div className="text-center">
          <h1 className="text-slate-900 dark:text-neutral-50 text-xl font-semibold mb-2">
            Create your account
          </h1>

          <p className="text-sm text-slate-600 dark:text-neutral-400">
            Sign up to start managing your expenses.
          </p>
        </div>

        {errorMsg && (
          <div
            role="alert"
            className="mt-6 p-3 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded-md text-sm font-medium border border-red-200 dark:border-red-900/50"
          >
            {errorMsg}
          </div>
        )}

        {successMsg && (
          <div
            role="alert"
            className="mt-6 p-3 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-md text-sm font-medium border border-green-200 dark:border-green-900/50"
          >
            {successMsg}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="space-y-6 mt-6"
        >          {/* Full Name */}
          <div>
            <label
              htmlFor="fullname"
              className="mb-2 text-slate-900 dark:text-neutral-50 font-medium text-sm inline-block"
            >
              Full Name
            </label>

            <input
              type="text"
              id="fullname"
              name="fullname"
              placeholder="John Doe"
              required
              disabled={loading}
              className="px-3 py-2.5 text-sm text-slate-900 dark:text-neutral-50 rounded-md bg-white dark:bg-neutral-800 w-full outline-1 -outline-offset-1 outline-slate-300 dark:outline-neutral-700 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600 dark:focus:outline-blue-500 transition-colors"
            />
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="mb-2 text-slate-900 dark:text-neutral-50 font-medium text-sm inline-block"
            >
              Email
            </label>

            <input
              type="email"
              id="email"
              name="email"
              placeholder="john@example.com"
              required
              disabled={loading}
              className="px-3 py-2.5 text-sm text-slate-900 dark:text-neutral-50 rounded-md bg-white dark:bg-neutral-800 w-full outline-1 -outline-offset-1 outline-slate-300 dark:outline-neutral-700 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600 dark:focus:outline-blue-500 transition-colors"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <label
              htmlFor="password"
              className="mb-2 text-slate-900 dark:text-neutral-50 font-medium text-sm inline-block"
            >
              Password
            </label>

            <button
              type="button"
              onClick={toggleVisibility}
              aria-label={isVisible ? "Hide password" : "Show password"}
              className="absolute top-10 right-2 p-0.5 flex cursor-pointer rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="size-[18px] fill-slate-400 dark:fill-neutral-500 text-slate-400 dark:text-neutral-500 overflow-visible"
                viewBox="0 0 128 128"
              >
                <path d="M64 104C22.127 104 1.367 67.496.504 65.943a4 4 0 010-3.887C1.367 60.504 22.127 24 64 24s62.633 36.504 63.496 38.057a4 4 0 010 3.887C126.633 67.496 105.873 104 64 104zM8.707 63.994C13.465 71.205 32.146 96 64 96c31.955 0 50.553-24.775 55.293-31.994C114.535 56.795 95.854 32 64 32 32.045 32 13.447 56.775 8.707 63.994zM64 88c-13.234 0-24-10.766-24-24s10.766-24 24-24 24 10.766 24 24-10.766 24-24 24zm0-40c-8.822 0-16 7.178-16 16s7.178 16 16 16 16-7.178 16-16-7.178-16-16-16z" />
                {!isVisible && (
                  <path
                    d="M15 15l98 98"
                    stroke="currentColor"
                    strokeWidth="10"
                    strokeLinecap="round"
                  />
                )}
              </svg>
            </button>

            <input
              type={isVisible ? "text" : "password"}
              id="password"
              name="password"
              placeholder="••••••••"
              required
              disabled={loading}
              className="px-3 py-2.5 text-sm text-slate-900 dark:text-neutral-50 rounded-md bg-white dark:bg-neutral-800 w-full outline-1 -outline-offset-1 outline-slate-300 dark:outline-neutral-700 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600 dark:focus:outline-blue-500 transition-colors"
            />
          </div>

          {/* Confirm Password */}
          <div className="relative">
            <label
              htmlFor="confirmPassword"
              className="mb-2 text-slate-900 dark:text-neutral-50 font-medium text-sm inline-block"
            >
              Confirm Password
            </label>

            <button
              type="button"
              onClick={toggleConfirmVisibility}
              aria-label={
                isConfirmVisible
                  ? "Hide password"
                  : "Show password"
              }
              className="absolute top-10 right-2 p-0.5 flex cursor-pointer rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="size-[18px] fill-slate-400 dark:fill-neutral-500 text-slate-400 dark:text-neutral-500 overflow-visible"
                viewBox="0 0 128 128"
              >
                <path d="M64 104C22.127 104 1.367 67.496.504 65.943a4 4 0 010-3.887C1.367 60.504 22.127 24 64 24s62.633 36.504 63.496 38.057a4 4 0 010 3.887C126.633 67.496 105.873 104 64 104zM8.707 63.994C13.465 71.205 32.146 96 64 96c31.955 0 50.553-24.775 55.293-31.994C114.535 56.795 95.854 32 64 32 32.045 32 13.447 56.775 8.707 63.994zM64 88c-13.234 0-24-10.766-24-24s10.766-24 24-24 24 10.766 24 24-10.766 24-24 24zm0-40c-8.822 0-16 7.178-16 16s7.178 16 16 16 16-7.178 16-16-7.178-16-16-16z" />
                {!isConfirmVisible && (
                  <path
                    d="M15 15l98 98"
                    stroke="currentColor"
                    strokeWidth="10"
                    strokeLinecap="round"
                  />
                )}
              </svg>
            </button>

            <input
              type={isConfirmVisible ? "text" : "password"}
              id="confirmPassword"
              name="confirmPassword"
              placeholder="••••••••"
              required
              disabled={loading}
              className="px-3 py-2.5 text-sm text-slate-900 dark:text-neutral-50 rounded-md bg-white dark:bg-neutral-800 w-full outline-1 -outline-offset-1 outline-slate-300 dark:outline-neutral-700 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600 dark:focus:outline-blue-500 transition-colors"
            />
          </div>          {/* Terms & Conditions */}
          <div className="flex items-start">
            <label className="flex items-start gap-3 cursor-pointer group">
              <input
                type="checkbox"
                required
                disabled={loading}
                className="mt-1 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
              />

              <span className="text-sm text-slate-700 dark:text-neutral-300 leading-5">
                I agree to the{" "}
                <a
                  href="/terms"
                  className="text-blue-600 hover:underline"
                >
                  Terms of Service
                </a>{" "}
                and{" "}
                <a
                  href="/privacy"
                  className="text-blue-600 hover:underline"
                >
                  Privacy Policy
                </a>.
              </span>
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 px-3.5 text-sm rounded-md font-semibold cursor-pointer tracking-wide text-white border border-blue-600 bg-blue-600 hover:bg-blue-700 dark:border-blue-500 dark:bg-blue-500 dark:hover:bg-blue-600 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </form>

        <div className="flex items-center gap-4 my-6">
          <hr className="w-full border-slate-300 dark:border-neutral-700" />

          <p className="text-sm text-slate-700 dark:text-neutral-300">
            or
          </p>

          <hr className="w-full border-slate-300 dark:border-neutral-700" />
        </div>

        <button
          type="button"
          onClick={handleGoogleSignIn}
          disabled={loading}
          className="w-full flex items-center justify-center gap-2.5 py-2 px-3.5 text-sm rounded-md font-semibold text-slate-900 dark:text-neutral-50 border border-slate-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 hover:bg-gray-50 dark:hover:bg-neutral-700 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 transition-colors disabled:opacity-50"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 48 48"
            width="18"
            height="18"
          >
            <path
              fill="#FFC107"
              d="M43.611 20.083H42V20H24v8h11.303C33.654 32.657 29.223 36 24 36c-6.627 0-12-5.373-12-12S17.373 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"
            />
            <path
              fill="#FF3D00"
              d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"
            />
            <path
              fill="#4CAF50"
              d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"
            />
            <path
              fill="#1976D2"
              d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571l6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"
            />
          </svg>

          Continue with Google
        </button>

        <p className="mt-6 text-center text-sm text-slate-600 dark:text-neutral-400">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-medium text-blue-600 hover:underline"
          >
            Sign In
          </Link>
        </p>

      </div>
    </main>
  );
}
