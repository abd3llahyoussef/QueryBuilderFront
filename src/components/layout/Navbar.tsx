'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAppDispatch, useAppSelector } from '@/src/hooks/redux';
import { logout } from '@/src/store/authSlice';
import { useRouter } from 'next/navigation';
import { Sun, Moon, Database, LogOut, User } from 'lucide-react';
import { hydrateAuth } from '@/src/store/authSlice';

export default function Navbar() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    dispatch(hydrateAuth());
    setMounted(true);
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, [dispatch]);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const handleLogout = () => {
    dispatch(logout());
    router.push('/login');
  };

  if (!mounted) {
    return (
      <div className="navbar bg-base-100 shadow-lg px-4 sm:px-8 sticky top-0 z-50 backdrop-blur-md bg-opacity-80 h-16">
        <div className="navbar-start">
          <div className="flex items-center gap-2 text-xl font-bold">
            <Database className="text-primary w-8 h-8" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
              QueryBuilder
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="navbar bg-base-100 shadow-lg px-4 sm:px-8 sticky top-0 z-50 backdrop-blur-md bg-opacity-80">
      <div className="navbar-start">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold hover:opacity-80 transition-opacity">
          <Database className="text-primary w-8 h-8" />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
            QueryBuilder
          </span>
        </Link>
      </div>

      <div className="navbar-end gap-2 text-base-content">
        <button 
          onClick={toggleTheme} 
          className="btn btn-ghost btn-circle hover:bg-base-200 transition-colors"
          aria-label="Toggle Theme"
        >
          {theme === 'dark' ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-indigo-600" />}
        </button>

        {isAuthenticated ? (
          <div className="dropdown dropdown-end">
            <label tabIndex={0} className="btn btn-ghost btn-circle avatar border-2 border-primary/20">
              <div className="w-10 rounded-full flex items-center justify-center bg-base-200">
                <User className="w-6 h-6 text-primary" />
              </div>
            </label>
            <ul tabIndex={0} className="mt-3 z-[1] p-2 shadow menu menu-sm dropdown-content bg-base-200 rounded-box w-52 border border-base-300">
              <li className="px-4 py-2 font-semibold text-primary">{user?.username}</li>
              <div className="divider my-0"></div>
              <li><Link href="/dashboard">Dashboard</Link></li>
              <li>
                <button onClick={handleLogout} className="text-error">
                  <LogOut className="w-4 h-4" /> Logout
                </button>
              </li>
            </ul>
          </div>
        ) : (
          <div className="flex gap-2">
            <Link href="/login" className="btn btn-ghost btn-sm">Login</Link>
            <Link href="/register" className="btn btn-primary btn-sm rounded-lg">Register</Link>
          </div>
        )}
      </div>
    </div>
  );
}
