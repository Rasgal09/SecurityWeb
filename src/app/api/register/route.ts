// src/app/api/register/route.ts
import { NextResponse } from 'next/server';
import bcrypt from 'bcrypt';
import connectDB from '@/lib/db';
import User from '@/models/User';

export async function POST(request: Request) {
  try {
    await connectDB(); // Conecta a la base de datos

    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ message: 'Email and password are required' }, { status: 400 });
    }

    // Comprueba si el usuario ya existe
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json({ message: 'User with this email already exists' }, { status: 409 });
    }

    // Hashea la contraseña
    const hashedPassword = await bcrypt.hash(password, 10); // 10 es el costo del salt

    // Crea y guarda el nuevo usuario
    const newUser = await User.create({ email, password: hashedPassword });

    // No devuelvas la contraseña ni el hash completo en la respuesta
    return NextResponse.json({ message: 'User registered successfully', userId: newUser._id }, { status: 201 });

  } catch (error: unknown) {
    console.error('Registration error:', error);
    if (typeof error === 'object' && error !== null && 'code' in error && (error as { code?: number }).code === 11000) { // Error de duplicidad de clave (email único)
      return NextResponse.json({ message: 'A user with this email already exists.' }, { status: 409 });
    }
    return NextResponse.json({ message: 'Something went wrong during registration.' }, { status: 500 });
  }
}