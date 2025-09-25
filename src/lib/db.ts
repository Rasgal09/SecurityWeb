// src/lib/db.ts
import mongoose, { Mongoose } from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error(
    'Please define the MONGODB_URI environment variable inside .env.local'
  );
}

/**
 * La conexión a la base de datos en un entorno serverless puede ser un desafío.
 * Quieres evitar crear una nueva conexión en cada invocación de función,
 * pero también necesitas asegurarte de que la conexión se establezca.
 * Este enfoque almacena en caché la conexión en el objeto global para reutilizarla.
 */

// 1. Declaramos la variable global para el caché de mongoose
declare global {
  var mongoose: {
    conn: Mongoose | null;
    promise: Promise<Mongoose> | null;
  };
}

// Usamos el caché global si existe, si no, lo inicializamos.
let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

async function dbConnect() {
  // 2. Si ya tenemos una conexión en caché, la retornamos inmediatamente.
  if (cached.conn) {
    return cached.conn;
  }

  // 3. Si no hay una promesa de conexión, la creamos.
  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
    };

    cached.promise = mongoose.connect(MONGODB_URI as string, opts).then((mongoose) => {
      console.log('✅ New connection to MongoDB established.');
      return mongoose;
    });
  }

  // 4. Esperamos a que la promesa de conexión se resuelva y guardamos la conexión en el caché.
  try {
    cached.conn = await cached.promise;
  } catch (e) {
    // Si la conexión falla, reseteamos la promesa para poder intentarlo de nuevo en la próxima petición.
    cached.promise = null;
    throw e;
  }

  return cached.conn;
}

export default dbConnect;