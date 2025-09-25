// models/User.ts
import mongoose from 'mongoose';
import * as bcrypt from 'bcrypt';

const UserSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, 'El usuario es requerido'],
        unique: true,
        trim: true,
        minlength: 3,
    },
    // La contraseña en la DB es el HASH, no el texto plano.
    password: {
        type: String,
        required: [true, 'La contraseña es requerida'],
    },
    // Podrías añadir un email, pero asegúrate de que también sea único
});

// MIDDLEWARE PRE-SAVE de Mongoose:
// Esto se ejecuta ANTES de que el documento sea guardado en la DB
UserSchema.pre('save', async function (next) {
    // Solo hashear si la contraseña ha sido modificada (o es nueva)
    if (!this.isModified('password')) {
        return next();
    }
    try {
        // Generar el 'salt' (cadena aleatoria para hacer el hash más seguro)
        const salt = await bcrypt.genSalt(10); // 10 es un buen costo de hashing
        // Hashear la contraseña con el 'salt'
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (error) {
        next(error as Error);
    }
});

// Método para comparar la contraseña ingresada con el hash almacenado
UserSchema.methods.comparePassword = async function (candidatePassword: string) {
    return bcrypt.compare(candidatePassword, this.password);
};

export default (mongoose.models.User || mongoose.model('User', UserSchema));