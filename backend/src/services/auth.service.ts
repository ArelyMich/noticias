import { UserRepository } from "../repositories/user.repository";
import { hashPassword } from "../utils/password";
import { validateRegister } from "../validations/auth.validation";
import { comparePassword } from "../utils/password";
import { generateToken } from "../utils/jwt";

export class AuthService {

    private repository = new UserRepository();

    async register(email: string, password: string) {

        // Validar datos
        validateRegister(email, password);

        // Verificar si ya existe el usuario
        const existingUser = await this.repository.findByEmail(email);

        if (existingUser) {
            throw new Error("El correo ya está registrado");
        }

        // Encriptar contraseña
        const hashedPassword = await hashPassword(password);

        // Guardar usuario
        const user = await this.repository.create(
            email,
            hashedPassword
        );

        // Nunca devolver la contraseña
        return {
            id: user.id,
            email: user.email,
            createdAt: user.createdAt
        };

    }

    async login(email: string, password: string) {

    const user = await this.repository.findByEmail(email);

    if (!user) {
        throw new Error("Correo o contraseña incorrectos");
    }

    const validPassword = await comparePassword(
        password,
        user.password
    );

    if (!validPassword) {
        throw new Error("Correo o contraseña incorrectos");
    }

    const token = generateToken(
        user.id,
        user.email
    );

    return {
        token,
        user: {
            id: user.id,
            email: user.email
        }
    };

}

async profile(userId: number) {

    const user = await this.repository.findById(userId);

    if (!user) {

        throw new Error("Usuario no encontrado");

    }

    return {
        id: user.id,
        email: user.email,
        createdAt: user.createdAt
    };

}

async deleteAccount(userId: number) {

    await this.repository.deleteById(userId);

    return {
        message: "Cuenta eliminada correctamente"
    };

}

}