// src/app/api/auth/[...nextauth]/route.ts
import NextAuth, { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import dbConnect from '@/lib/db';
import User from '@/models/User';

// ----------------------------------------------------
// Opciones de Autenticación Principal
// ----------------------------------------------------
export const authOptions: NextAuthOptions = {
    providers: [
        CredentialsProvider({
            name: 'Credentials',
            credentials: {
                username: { label: 'Username', type: 'text' },
                password: { label: 'Password', type: 'password' }
            },
            async authorize(credentials) {
                // 1. Conexión a la DB
                await dbConnect();
                
                if (!credentials?.username || !credentials.password) return null;

                // 2. Búsqueda de usuario
                const user = await User.findOne({ username: credentials.username });
                if (!user) return null;

                // 3. Verificación segura de contraseña (bcrypt)
                const isMatch = await user.comparePassword(credentials.password);

                if (isMatch) {
                    // Autenticación exitosa. Retorna un objeto con las propiedades que extendiste.
                    return {
                        id: user._id.toString(), 
                        username: user.username,
                    };
                }
                return null;
            }
        })
    ],
    // Habilita la estrategia JWT (esencial para serverless y seguridad)
    session: {
        strategy: 'jwt', 
    },
    // Página de login
    pages: {
        signIn: '/login', 
    },
    // CLAVE SECRETA para firmar y cifrar el JWT
    secret: process.env.NEXTAUTH_SECRET, 
    
    // ----------------------------------------------------
    // Callbacks para gestionar el flujo del JWT y la Sesión
    // ----------------------------------------------------
    callbacks: {
        // 1. Callback JWT: Transfiere datos del usuario al token
        async jwt({ token, user }) {
            if (user) {
                // Se usa 'user' solo en el inicio de sesión
                token.id = user.id;
                token.username = user.username;
            }
            return token;
        },
        
        // 2. Callback de Sesión: Transfiere datos del token a la sesión
        async session({ session, token }) {
            // Verifica que el token exista Y que el objeto user de la sesión no sea nulo/indefinido
            if (token && session.user) {
                session.user.id = token.id as string;
                session.user.username = token.username as string;
            }
            return session;
        },
    },
};

// ----------------------------------------------------
// Manejador de Rutas para Next.js App Router
// ----------------------------------------------------
const handler = NextAuth(authOptions);

// Exportar funciones nombradas para App Router para manejar las peticiones GET y POST
export { handler as GET, handler as POST };