"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { auth } from '@/lib/auth';
import { LovableGradient } from '@/components/ui/lovable-gradient';

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 shrink-0">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hint, setHint] = useState<string | null>(null);

  const handleDemoLogin = async () => {
    setIsLoading(true);
    try {
      await auth.login('admin@hotelgpt.com', 'demo');
      router.push('/dashboard');
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await auth.login(email || 'admin@hotelgpt.com', password);
      router.push('/dashboard');
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex w-full bg-[#0d0d0f] text-white">
      {/* Left Side - Liquid Glass Login Panel */}
      <div className="relative flex-1 flex flex-col justify-center py-12 px-6 sm:px-10 lg:flex-none lg:w-1/2 xl:w-[44%] overflow-hidden">
        <LovableGradient />
        <div className="pointer-events-none absolute inset-0 bg-black/25" />

        <div
          className="relative z-10 mx-auto w-full max-w-[390px] rounded-3xl border border-white/20 bg-black/40 p-7 sm:p-8 backdrop-blur-2xl backdrop-saturate-150 overflow-hidden"
          style={{
            boxShadow:
              '0 28px 80px -16px rgba(0,0,0,0.7), inset 0 1px 0 0 rgba(255,255,255,0.28), inset 0 -1px 0 0 rgba(255,255,255,0.06)',
          }}
        >
          {/* Specular liquid-glass sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-white/[0.14] via-white/[0.02] to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent"
          />

          <div className="relative z-10">
            <div className="mb-7">
              <h1 className="text-[1.625rem] font-semibold tracking-tight text-white">
                Welcome back
              </h1>
              <p className="mt-1.5 text-sm text-zinc-300/80">
                Sign in to your HotelGPT workspace.
              </p>
            </div>

            <button
              type="button"
              onClick={handleDemoLogin}
              disabled={isLoading}
              className="w-full h-11 rounded-xl border border-white/15 bg-white/[0.07] hover:bg-white/[0.13] backdrop-blur-md transition-colors flex items-center justify-center gap-2.5 text-sm font-medium text-white cursor-pointer disabled:opacity-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
            >
              <GoogleIcon />
              <span>Continue with Google</span>
            </button>

            <div className="my-6 flex items-center gap-3">
              <div className="h-px flex-1 bg-white/15" />
              <span className="text-[11px] font-medium tracking-wider text-zinc-300/70 uppercase">
                OR
              </span>
              <div className="h-px flex-1 bg-white/15" />
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-1.5">
                <label htmlFor="login-email" className="block text-xs font-medium text-zinc-100">
                  Email
                </label>
                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@hotelgpt.com"
                  required
                  className="h-11 w-full rounded-xl border border-white/15 bg-white/[0.06] backdrop-blur-md px-3.5 text-sm text-white placeholder:text-zinc-400 outline-none transition-colors focus:border-white/35 focus:bg-white/[0.1]"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label htmlFor="login-password" className="block text-xs font-medium text-zinc-100">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setHint('Demo mode active — enter any password or click Continue with Google.')
                    }
                    className="text-xs text-zinc-300/80 hover:text-white transition-colors cursor-pointer"
                  >
                    Forgot?
                  </button>
                </div>
                <input
                  id="login-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="h-11 w-full rounded-xl border border-white/15 bg-white/[0.06] backdrop-blur-md px-3.5 text-sm text-white placeholder:text-zinc-400 outline-none transition-colors focus:border-white/35 focus:bg-white/[0.1]"
                />
              </div>

              {hint && (
                <p className="text-xs text-zinc-200 bg-white/[0.08] border border-white/15 rounded-lg px-3 py-2 backdrop-blur-md">
                  {hint}
                </p>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="mt-2 h-11 w-full rounded-xl bg-white text-zinc-950 hover:bg-zinc-100 transition-colors text-sm font-medium cursor-pointer disabled:opacity-50 shadow-[0_10px_30px_-8px_rgba(255,255,255,0.35)]"
              >
                {isLoading ? 'Signing in...' : 'Sign in'}
              </button>
            </form>

            <p className="mt-6 text-center text-xs text-zinc-300/75">
              No account?{' '}
              <button
                type="button"
                onClick={handleDemoLogin}
                disabled={isLoading}
                className="font-semibold text-white hover:underline cursor-pointer disabled:opacity-50"
              >
                Start free trial
              </button>
            </p>
          </div>
        </div>
      </div>

      {/* Right Side - Hotel Image */}
      <div className="hidden lg:block relative w-0 flex-1">
        <img
          className="absolute inset-0 h-full w-full object-cover"
          src="/hotel-bg.jpg"
          alt="Luxury Hotel"
        />
        <div className="absolute inset-0 bg-black/20" />
      </div>
    </div>
  );
}
