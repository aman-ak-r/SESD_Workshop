import { Request, Response, NextFunction } from 'express';
import { AuthService } from '../services/auth.service';

export class AuthController {
    private authService: AuthService;

    constructor() {
        this.authService = new AuthService();
    }

    register = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { user, token } = await this.authService.register(req.body);
            res.status(201).json({ success: true, token, data: user });
        } catch (error) {
            next(error);
        }
    };

    login = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { user, token } = await this.authService.login(req.body);
            res.status(200).json({ success: true, token, data: user });
        } catch (error) {
            next(error);
        }
    };
}
