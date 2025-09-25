// src/app/(dashboard)/dashboard/page.tsx
import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import React from 'react';
import { authOptions } from '@/app/api/auth/[...nextauth]/route'; // Importa las opciones de auth

export default async function DashboardPage() {
  const session = await getServerSession(authOptions); // Usar authOptions para obtener la sesión

  if (!session) {
    redirect('/login');
  }

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
      <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
        Welcome to your Dashboard, {session?.user?.email}!
      </h1>
      <p className="text-lg text-gray-700 dark:text-gray-300 text-center max-w-xl">
        This is a secure area accessible only to authenticated users.
        Congratulations on building a secure web application!
      </p>
      <div className="mt-8">
        {/* Aquí puedes añadir más contenido o funcionalidades futuras */}
        <p className="text-gray-600 dark:text-gray-400">
          Your professor will have a tough time with this one. 😉
        </p>
      </div>
    </div>
  );
}