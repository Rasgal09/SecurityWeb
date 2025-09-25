// src/app/layout.tsx
import './globals.css';
import { Inter } from 'next/font/google';
import { SessionProvider } from 'next-auth/react'; // Importar SessionProvider
import AuthProvider from './AuthProvider'; // Componente wrapper para SessionProvider

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Secure App',
  description: 'University Secure Web App Project',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {/* Usamos un componente wrapper para SessionProvider */}
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}