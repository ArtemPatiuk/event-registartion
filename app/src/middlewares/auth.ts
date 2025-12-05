import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import Users from '../models/user/user.model';

interface JwtPayload {
	id: string;
	iat: number;
	exp: number;
}

interface AuthRequest extends Request {
	user?: any;
}

export const auth = async (req: AuthRequest, res: Response, next: NextFunction) => {
	try {
		const authHeader = req.headers.authorization;
		if (!authHeader) {
			return res.status(401).json({ message: 'Токен не надано' });
		}

		const token = authHeader.split(' ')[1];
		if (!token) {
			return res.status(401).json({ message: 'Невірний формат токена' });
		}

		const decoded = jwt.verify(token, process.env.JWT_SECRET!) as JwtPayload;

		const user = await Users.findByPk(decoded.id, {
			attributes: ['id', 'email', 'username', 'roles'],
		});

		if (!user) {
			return res.status(401).json({ message: 'Користувача не знайдено' });
		}
		req.user = user;

		next();
	} catch (error) {
		console.error(error);
		res.status(401).json({ message: 'Не авторизований' });
	}
};
