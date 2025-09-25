// src/app/page.tsx
import { redirect } from 'next/navigation';

export default function HomePage() {
  // Redirigir directamente al login si es la página principal
  // El middleware o la comprobación de sesión en el layout manejarán la autenticación
  redirect('/login');
}