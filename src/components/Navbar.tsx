// src/components/Navbar.tsx
'use client';

import React from 'react';
import { signOut, useSession } from 'next-auth/react';
import Link from 'next/link';

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="bg-white dark:bg-gray-800 shadow-sm py-4">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link href="/dashboard" className="text-2xl font-bold text-gray-900 dark:text-white">
          SecureApp
        </Link>
        <div className="flex items-center space-x-4">
          {session?.user ? (
            <>
              <span className="text-gray-700 dark:text-gray-300">
                Hi, {session.user.email}!
              </span>
              <button
                onClick={() => signOut({ callbackUrl: '/login' })} // Redirige al login después de cerrar sesión
                className="py-2 px-4 bg-red-600 hover:bg-red-700 text-white font-medium rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="text-gray-700 dark:text-gray-300 hover:text-blue-600">
                Login
              </Link>
              <Link href="/register" className="py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md shadow-sm">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}