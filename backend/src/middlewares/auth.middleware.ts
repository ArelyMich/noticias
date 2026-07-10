import { Request, Response, NextFunction } from "express";
import { verifyToken } from "../utils/jwt";

interface JwtPayload {
    id: number;
    email: string;
}

export interface AuthRequest extends Request {
    user?: JwtPayload;
}

export function authMiddleware(
    req: AuthRequest,
    res: Response,
    next: NextFunction
) {

    const authHeader = req.headers.authorization;

    if (!authHeader) {

        return res.status(401).json({
            success: false,
            message: "Token no proporcionado"
        });

    }

    const token = authHeader.split(" ")[1];

    try {

        const decoded = verifyToken(token) as JwtPayload;

        req.user = decoded;

        next();

    } catch {

        return res.status(401).json({
            success: false,
            message: "Token inválido"
        });

    }

}