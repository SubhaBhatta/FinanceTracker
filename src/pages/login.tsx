import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  isSupabaseConfigured,
  supabase,
  supabaseConfigError,
} from "../../backend/supabase/supabaseClient";

export default function LoginForm() {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(
    isSupabaseConfigured ? null : supabaseConfigError
  );
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");

  const toggleVisibility = () => {
    setIsVisible((prevState) => !prevState);
  };

  useEffect(() => {
    if (!isSupabaseConfigured) {
      return;
    }

    // Catches both an already-active session on mount and any session
    // created after a successful sign-in (email/password or OAuth redirect).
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

  // 1. Supabase Google OAuth
  const handleGoogleSignIn = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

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

  // 2. Supabase Email / Password Sign In
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!isSupabaseConfigured) {
      setErrorMsg(supabaseConfigError);
      return;
    }

    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      setErrorMsg(error.message);
      return;
    }

    // Success! Navigate user to your protected index route
    navigate("/dashboard");
  };

  const handlePasswordReset = async () => {
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!isSupabaseConfigured) {
      setErrorMsg(supabaseConfigError);
      return;
    }

    if (!email) {
      setErrorMsg("Enter your email address first.");
      return;
    }

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/login`,
    });

    if (error) {
      setErrorMsg(error.message);
      return;
    }

    setSuccessMsg("Password reset instructions have been sent to your email.");
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#030304] text-white flex flex-col items-center justify-center px-4">
      {/* Background Grids & Ambient Glows */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div 
          className="absolute inset-0 opacity-[0.02] grayscale"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(255, 255, 255, 0.4) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255, 255, 255, 0.4) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />
        <div className="absolute top-[-10%] right-[-10%] h-[500px] w-[500px] rounded-full bg-indigo-500/5 blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] h-[400px] w-[400px] rounded-full bg-emerald-500/3 blur-[100px]" />
      </div>

      <div className="relative z-10 w-full max-w-md py-4">
        {/* Logo Header */}
        <div className="flex items-center justify-center mb-8">
          <Link
            className="group flex items-center gap-3 focus:outline-none"
            to="/"
            aria-label="Spendee home"
          >
            <span className="grid h-8 w-8 place-items-center rounded-sm border border-white/20 bg-white text-[11px] font-black tracking-tight text-black shadow-[0_0_32px_rgba(255,255,255,0.18)]">
              S
            </span>
            <span className="text-sm font-semibold uppercase tracking-[0.32em] text-white/90 transition group-hover:text-white">
              Spendee
            </span>
          </Link>
        </div>

        {/* Card Shell */}
        <div className="rounded-xl border border-white/5 bg-[#09090b]/80 backdrop-blur-md p-8 shadow-[0_24px_50px_rgba(0,0,0,0.8)] space-y-6">
          <div className="text-center">
            <h1 className="text-xl font-bold tracking-tight text-white">
              Welcome back
            </h1>
            <p className="text-xs text-white/45 mt-1">
              Enter your email and password to sign in to your dashboard.
            </p>
          </div>

          {/* Dynamic Error Messaging Banner */}
          {errorMsg && (
            <div
              role="alert"
              className="p-3.5 bg-rose-500/5 border border-rose-500/20 text-rose-400 rounded-lg text-xs font-semibold uppercase tracking-wider text-center"
            >
              {errorMsg}
            </div>
          )}

          {successMsg && (
            <div
              role="status"
              className="p-3.5 bg-emerald-500/5 border border-emerald-500/20 text-emerald-400 rounded-lg text-xs font-semibold uppercase tracking-wider text-center"
            >
              {successMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-[10px] font-bold uppercase tracking-wider text-white/45"
              >
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="john@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="w-full rounded-lg border border-white/10 bg-white/[0.02] px-3.5 py-2.5 text-sm text-white placeholder-white/30 outline-none transition duration-200 focus:border-white/30 focus:bg-white/[0.04]"
                required
                disabled={loading}
              />
            </div>

            <div className="relative">
              <label
                htmlFor="password"
                className="mb-2 block text-[10px] font-bold uppercase tracking-wider text-white/45"
              >
                Password
              </label>

              <button
                type="button"
                id="togglePassword"
                onClick={toggleVisibility}
                aria-label={isVisible ? "Hide password" : "Show password"}
                aria-pressed={isVisible}
                className="absolute top-10 right-3 p-1 text-white/30 hover:text-white transition focus:outline-none"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="size-[18px] fill-current overflow-visible"
                  viewBox="0 0 128 128"
                >
                  <path d="M64 104C22.127 104 1.367 67.496.504 65.943a4 4 0 0 1 0-3.887C1.367 60.504 22.127 24 64 24s62.633 36.504 63.496 38.057a4 4 0 0 1 0 3.887C126.633 67.496 105.873 104 64 104zM8.707 63.994C13.465 71.205 32.146 96 64 96c31.955 0 50.553-24.775 55.293-31.994C114.535 56.795 95.854 32 64 32 32.045 32 13.447 56.775 8.707 63.994zM64 88c-13.234 0-24-10.766-24-24s10.766-24 24-24 24 10.766 24 24-10.766 24-24 24zm0-40c-8.822 0-16 7.178-16 16s7.178 16 16 16 16-7.178 16-16-7.178-16-16-16z"></path>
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
                className="w-full rounded-lg border border-white/10 bg-white/[0.02] px-3.5 py-2.5 text-sm text-white placeholder-white/30 outline-none transition duration-200 focus:border-white/30 focus:bg-white/[0.04]"
                required
                disabled={loading}
              />
            </div>

            <div className="flex items-center justify-between gap-2 pt-2">
              <label className="flex items-center cursor-pointer group">
                <input
                  id="remember"
                  name="remember"
                  type="checkbox"
                  className="sr-only"
                />
                <span
                  className="flex h-4 w-4 shrink-0 items-center justify-center rounded border border-white/20 bg-white/[0.02] transition duration-150 group-hover:border-white/40 group-has-[input:checked]:bg-white group-has-[input:checked]:border-white"
                  aria-hidden="true"
                >
                  <svg
                    className="size-2.5 text-black opacity-0 group-has-[input:checked]:opacity-100 transition"
                    viewBox="0 0 12 10"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <path d="M1 5l3 3 7-7" />
                  </svg>
                </span>
                <span className="ml-2.5 text-xs text-white/50 select-none group-hover:text-white/80 transition">
                  Remember me
                </span>
              </label>

              <button
                type="button"
                onClick={handlePasswordReset}
                className="text-xs text-white/50 hover:text-white transition focus:outline-none"
              >
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-4 w-full rounded-lg bg-white py-3 text-xs font-semibold uppercase tracking-wider text-black transition hover:bg-white/90 disabled:opacity-50"
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <div className="flex items-center gap-4 py-2">
            <hr className="w-full border-white/5" />
            <p className="text-[10px] font-bold uppercase tracking-wider text-white/30 text-center">
              or
            </p>
            <hr className="w-full border-white/5" />
          </div>

          <div>
            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={loading}
              className="w-full flex items-center justify-center gap-2.5 rounded-lg border border-white/10 bg-white/[0.02] py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-white/[0.08] transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 48 48"
                width="16"
                height="16"
                className="mr-1"
              >
                <path
                  fill="#FFC107"
                  d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12
                  c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24
                  c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"
                />
                <path
                  fill="#FF3D00"
                  d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039
                  l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"
                />
                <path
                  fill="#4CAF50"
                  d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36
                  c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"
                />
                <path
                  fill="#1976D2"
                  d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571
                  c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"
                />
              </svg>
              Continue with Google
            </button>
          </div>

          <p className="text-center text-xs text-white/45">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="font-semibold text-white hover:underline transition"
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
