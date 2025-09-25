// src/next-auth.d.ts

import 'next-auth';
import '@next-auth/jwt';

// 1. Extiende la interfaz User (lo que devuelve el authorize)
declare module 'next-auth' {
    interface User {
        id: string;
        username: string; // Tu propiedad personalizada
    }
    
    // 2. Extiende la interfaz Session (lo que usas en el Dashboard)
    interface Session {
        user: {
            id: string; // Tu propiedad personalizada
            username: string; // Tu propiedad personalizada
        } & DefaultSession['user'];
    }
}

// 3. Extiende la interfaz JWT (el token que viaja en la cookie)
declare module '@next-auth/jwt' {
    interface JWT {
        id: string; // Tu propiedad personalizada
        username: string; // Tu propiedad personalizada
    }
}