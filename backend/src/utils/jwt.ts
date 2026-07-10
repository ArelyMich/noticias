import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET as string;

if (!JWT_SECRET) {
    throw new Error("JWT_SECRET no está definido en las variables de entorno.");
}

export function generateToken(userId: number, email: string) {

    return jwt.sign(
        {
            id: userId,
            email
        },
        JWT_SECRET,
        {
            expiresIn: "24h"
        }
    );

}

export function verifyToken(token: string) {

    return jwt.verify(token, JWT_SECRET);

}