'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { CheckSquare, LogOut, LayoutDashboard, Menu, X } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/lib/hooks';
import { signOut, loadUser } from '@/lib/features/auth/authSlice';

export default function Navbar() {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    dispatch(loadUser());
  }, [dispatch]);

  const handleSignOut = async () => {
    await dispatch(signOut());
    window.location.href = '/';
  };

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Link href={user ? '/dashboard' : '/'} className="flex items-center gap-2">
              <CheckSquare className="h-7 w-7 text-indigo-600" />
              <span className="text-xl font-bold text-slate-900">TaskFlow</span>
            </Link>
          </div>

          {/* Desktop nav */}
          <div className="hidden sm:flex items-center gap-4">
            {user ? (
              <>
                <Link
                  href="/dashboard"
                  className="flex items-center gap-1 text-sm text-slate-600 hover:text-indigo-600 transition"
                >
                  <LayoutDashboard className="h-4 w-4" />
                  Dashboard
                </Link>
                <span className="text-sm text-slate-500">{user.email}</span>
                <button
                  onClick={handleSignOut}
                  className="flex items-center gap-1 text-sm text-slate-600 hover:text-red-600 transition cursor-pointer"
                >
                  <LogOut className="h-4 w-4" />
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="text-sm font-medium bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center sm:hidden">
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="text-slate-600 cursor-pointer"
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        {mobileOpen && (
          <div className="sm:hidden pb-4 space-y-2">
            {user ? (
              <>
                <Link
                  href="/dashboard"
                  className="block px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded"
                  onClick={() => setMobileOpen(false)}
                >
                  Dashboard
                </Link>
                <div className="px-3 py-2 text-sm text-slate-500">{user.email}</div>
                <button
                  onClick={() => {
                    handleSignOut();
                    setMobileOpen(false);
                  }}
                  className="block w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded cursor-pointer"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="block px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded"
                  onClick={() => setMobileOpen(false)}
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="block px-3 py-2 text-sm font-medium bg-indigo-600 text-white rounded text-center"
                  onClick={() => setMobileOpen(false)}
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
