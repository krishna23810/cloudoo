import React, { useState } from "react";
import Logo from "../layout/Logo.jsx";
import { useCloud } from "../../context/CloudContext.jsx";

export default function AuthModal() {
  const { authModal, setAuthModal, login, register } = useCloud();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [mode, setMode] = useState(authModal || "login");

  if (!authModal) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      if (mode === "login") {
        await login(email, password);
      } else {
        await register(email, password, name);
      }
      setEmail("");
      setPassword("");
      setName("");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div
      className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 z-50"
      onClick={() => setAuthModal(null)}
    >
      <div
        className="bg-white border border-slate-200 rounded-3xl p-8 w-full max-w-md shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col items-center mb-6">
          <div className="mb-3">
            <Logo />
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-zinc-950 mt-1">
            {mode === "login" ? "Sign in to Oddsteal Cloud" : "Create developer account"}
          </h2>
          <p className="text-xs text-zinc-500 mt-1">
            {mode === "login"
              ? "Welcome back. Manage your projects and storage keys."
              : "Zero configuration. Instant public storage key."}
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "register" && (
            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1">Your Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Alex Dev"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-white border border-zinc-300 rounded-xl px-3.5 py-2 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-zinc-700 mb-1">Email Address</label>
            <input
              type="email"
              required
              placeholder="name@oddsteal.tech"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white border border-zinc-300 rounded-xl px-3.5 py-2 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-700 mb-1">Password</label>
            <input
              type="password"
              required
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-white border border-zinc-300 rounded-xl px-3.5 py-2 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-zinc-950 hover:bg-zinc-800 text-white rounded-full py-2.5 text-xs font-medium cursor-pointer shadow-xs transition-all mt-2"
          >
            {mode === "login" ? "Sign In →" : "Create Account →"}
          </button>
        </form>

        <div className="text-center mt-5 text-xs text-zinc-500">
          {mode === "login" ? (
            <>
              Don't have an account?{" "}
              <button
                onClick={() => { setMode("register"); setError(""); }}
                className="text-[#4338ca] font-semibold hover:underline cursor-pointer"
              >
                Create one
              </button>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <button
                onClick={() => { setMode("login"); setError(""); }}
                className="text-[#4338ca] font-semibold hover:underline cursor-pointer"
              >
                Sign in
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
