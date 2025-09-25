// src/app/(auth)/login/page.tsx
'use client';

import React, { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import AuthForm from '@/components/AuthForm';
import Link from 'next/link';

export default function LoginPage() {
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleSubmit = async (email: string, password: string) => {
    setError(null);
    try {
      const result = await signIn('credentials', {
        redirect: false, // Evita la redirección automática
        email,
        password,
      });

      if (result?.error) {
        setError(result.error);
      } else if (result?.ok) {
        router.push('/dashboard'); // Redirige al dashboard si el login es exitoso
      }
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unexpected error occurred.');
      }
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-6">
        Login
      </h1>
      <AuthForm buttonText="Login" onSubmit={handleSubmit} />
      {error && (
        <p className="text-red-500 text-sm mt-4 text-center">{error}</p>
      )}
      <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-4">
        Don&apos;t have an account?{' '}
        <Link href="/register" className="text-blue-600 hover:underline">
          Register here
        </Link>
      </p>
    </div>
  );
}