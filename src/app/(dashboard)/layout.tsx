// src/app/(dashboard)/layout.tsx
import React from 'react';
import Navbar from '@/components/Navbar';
import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Asegúrate de que solo los usuarios autenticados puedan acceder al dashboard
  // Esto es una comprobación del lado del servidor.
  const session = await getServerSession();

  if (!session) {
    redirect('/login');
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <Navbar />
      <main className="container mx-auto p-4 py-8">
        {children}
      </main>
    </div>
  );
}