import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import Logo from "../components/ui/Logo.jsx";
import { useCloud } from "../context/CloudContext.jsx";

export default function RegisterPage() {
  const { register, user } = useCloud();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // If already logged in, redirect to keys
  React.useEffect(() => {
    if (user) {
      navigate("/keys");
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await register(email, password, name);
      navigate("/keys");
    } catch (err) {
      setError(err.message || "Failed to create account");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 bg-gradient-to-b from-[#F5F2FD] via-white to-white flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md px-4">
        {/* Logo & Headline */}
        <div className="flex flex-col items-center text-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-950 font-heading">
            Get your live API key
          </h1>

          {/* Quick Perks */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-4 text-[11px] font-medium text-zinc-500">
            <span className="flex items-center gap-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200/60 rounded-full px-2.5 py-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              ₹0 egress fees
            </span>
            <span className="flex items-center gap-1.5 bg-indigo-50 text-indigo-700 border border-indigo-200/60 rounded-full px-2.5 py-1">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
              Cloudflare R2 engine
            </span>
            <span className="flex items-center gap-1.5 bg-zinc-100 text-zinc-700 rounded-full px-2.5 py-1">
              Instant CDN URLs
            </span>
          </div>
        </div>

        {/* Card */}
        <div className="bg-white py-8 px-6 sm:px-8 border border-zinc-200/90 rounded-3xl shadow-xl shadow-indigo-950/5">
          {error && (
            <div className="mb-5 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-600" />
              <span>{error}</span>
            </div>
          )}

          {/* Optional Social Signup Slot (Ready for Google OAuth) */}
          <div className="space-y-3 mb-6">
            <button
              type="button"
              onClick={() => alert("Google Sign-In integration is ready to connect with your OAuth Client ID.")}
              className="w-full flex items-center justify-center gap-3 py-2.5 px-4 border border-zinc-300 rounded-full text-xs font-medium text-zinc-700 hover:bg-zinc-50 transition-colors cursor-pointer"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
              <span>Sign up with Google</span>
            </button>
          </div>

          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-zinc-200" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-white px-3 text-zinc-400">or sign up with email</span>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1">
                Your Name
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Alex Dev"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-white border border-zinc-300 rounded-xl px-3.5 py-2.5 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                required
                placeholder="name@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white border border-zinc-300 rounded-xl px-3.5 py-2.5 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1">
                Password
              </label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white border border-zinc-300 rounded-xl px-3.5 py-2.5 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-zinc-950 hover:bg-zinc-800 disabled:opacity-60 text-white rounded-full py-2.5 text-xs font-medium cursor-pointer shadow-xs transition-all mt-2"
            >
              {loading ? "Generating API Key..." : "Generate API Key →"}
            </button>
          </form>

          {/* Switch to Login */}
          <div className="text-center mt-6 pt-5 border-t border-zinc-100 text-xs text-zinc-500">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-[#4338ca] font-semibold hover:underline"
            >
              Sign in to your account
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
