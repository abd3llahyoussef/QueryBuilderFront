'use client';

import React, { useState } from 'react';
import { useAppDispatch } from '@/src/hooks/redux';
import { loginStart, loginSuccess, loginFailure } from '@/src/store/authSlice';
import axiosInstance from '@/src/api/axiosInstance';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { LogIn, Mail, Lock, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const dispatch = useAppDispatch();
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    dispatch(loginStart());

    try {
      const response = await axiosInstance.post('/user/login', { email, password });
      const { user, token } = response.data;
      console.log(user, token);
      dispatch(loginSuccess({ user, token }));
      setIsSuccess(true);

      setTimeout(() => {
        router.push('/dashboard');
      }, 1500);
    } catch (err: any) {
      const errorMsg = err.response?.data?.error || 'Login failed. Please check your credentials.';
      dispatch(loginFailure(errorMsg));
      setError(errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-4 bg-gradient-to-br from-base-100 to-base-200">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="card w-full max-w-md bg-base-100 shadow-2xl border border-base-300"
      >
        <div className="card-body gap-6">
          <div className="flex flex-col items-center gap-2">
            <div className="p-3 bg-primary/10 rounded-2xl text-primary">
              <LogIn className="w-8 h-8" />
            </div>
            <h2 className="text-3xl font-bold text-center">Welcome Back</h2>
            <p className="text-base-content/60 text-center">Log in to your account to continue</p>
          </div>

          {isSuccess ? (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex flex-col items-center gap-4 py-8 text-success"
            >
              <CheckCircle2 className="w-16 h-16" />
              <div className="text-center">
                <p className="text-xl font-bold">Login Successful!</p>
                <p className="text-sm opacity-80">Redirecting to dashboard...</p>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleLogin} className="flex flex-col gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Email Address</span>
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-base-content/40" />
                  <input
                    type="email"
                    placeholder="name@example.com"
                    className="input input-bordered w-full pl-10 focus:input-primary transition-all shadow-sm"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Password</span>
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-base-content/40" />
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="input input-bordered w-full pl-10 focus:input-primary transition-all shadow-sm"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              {error && (
                <div className="alert alert-error text-sm py-2 rounded-lg">
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                className={`btn btn-primary w-full mt-4 group ${isLoading ? 'loading' : ''}`}
                disabled={isLoading}
              >
                {!isLoading && (
                  <>
                    Log In
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          )}

          <div className="text-center mt-2">
            <p className="text-base-content/60 text-sm">
              Don't have an account?{' '}
              <Link href="/register" className="text-primary font-bold hover:underline">
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
