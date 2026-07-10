import { Request, Response } from "express";
import { AuthRequest } from "../middlewares/auth.middleware";
import { AuthService } from "../services/auth.service";


const service = new AuthService();

export class AuthController {

    async register(req: Request, res: Response) {

        try {

            const { email, password } = req.body;

            const user = await service.register(
                email,
                password
            );

            return res.status(201).json({
                success: true,
                message: "Usuario registrado correctamente",
                data: user
            });

        } catch (error) {

            return res.status(400).json({
                success: false,
                message: error instanceof Error ? error.message : "Error desconocido"
            });

        }

    }

    async login(req: Request, res: Response) {

        try {

            const { email, password } = req.body;

            const result = await service.login(
                email,
                password
            );

            return res.status(200).json({
                success: true,
                message: "Inicio de sesión correcto",
                data: result
            });

        } catch (error) {

            return res.status(401).json({
                success: false,
                message: error instanceof Error
                    ? error.message
                    : "Error desconocido"
            });

        }

    }

    async profile(req: AuthRequest, res: Response) {

    try {

        const user = await service.profile(req.user!.id);

        return res.status(200).json({
            success: true,
            data: user
        });

    } catch (error) {

        return res.status(404).json({
            success: false,
            message: error instanceof Error ? error.message : "Error"
        });

    }

}

async deleteAccount(req: AuthRequest, res: Response) {

    try {

        const result = await service.deleteAccount(req.user!.id);

        return res.status(200).json({
            success: true,
            ...result
        });

    } catch (error) {

        return res.status(400).json({
            success: false,
            message: error instanceof Error ? error.message : "Error"
        });

    }

}

}