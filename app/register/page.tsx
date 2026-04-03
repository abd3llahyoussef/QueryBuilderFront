'use client';

import React, { useState } from 'react';
import { useAppDispatch } from '@/src/hooks/redux';
import { loginSuccess, setAuthError } from '@/src/store/authSlice';
import axiosInstance from '@/src/api/axiosInstance';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { UserPlus, Mail, Lock, User, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function Register() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const response = await axiosInstance.post('/user/register', { username, email, password });
      if (response.data.error || response.data['Error creating user']) {
        setError(response.data.error || response.data['Error creating user']);
      } else {
        setIsSuccess(true);
        setTimeout(() => {
          router.push('/login');
        }, 2000);
      }
    } catch (err: any) {
      setError(err.response?.data?.error || 'Registration failed. Please try again.');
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
              <UserPlus className="w-8 h-8" />
            </div>
            <h2 className="text-3xl font-bold text-center">Create Account</h2>
            <p className="text-base-content/60 text-center">Join QueryBuilder and start generating queries</p>
          </div>

          {isSuccess ? (
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex flex-col items-center gap-4 py-8 text-success"
            >
              <CheckCircle2 className="w-16 h-16" />
              <div className="text-center">
                <p className="text-xl font-bold">Registration Successful!</p>
                <p className="text-sm opacity-80">Redirecting to login...</p>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleRegister} className="flex flex-col gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Username</span>
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-base-content/40" />
                  <input
                    type="text"
                    placeholder="johndoe"
                    className="input input-bordered w-full pl-10 focus:input-primary transition-all"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Email Address</span>
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-base-content/40" />
                  <input
                    type="email"
                    placeholder="name@example.com"
                    className="input input-bordered w-full pl-10 focus:input-primary transition-all"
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
                    className="input input-bordered w-full pl-10 focus:input-primary transition-all"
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
                    Sign Up
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          )}

          <div className="text-center mt-2">
            <p className="text-base-content/60 text-sm">
              Already have an account?{' '}
              <Link href="/login" className="text-primary font-bold hover:underline">
                Log in
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
