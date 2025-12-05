import { Request, Response } from 'express';
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken';
import Users from '../models/user/user.model';
import {token} from 'morgan'


export const login = async (req: Request, res: Response) => {
	const { email, password } = req.body;

	try {
		const user = await Users.findOne({ where: { email } });

		if (!user) {
			return res.status(400).json({ message: 'Користувача не знайдено' });
		}

		const isPasswordCorrect = await bcrypt.compare(password, user.get("password") as string);
		const secret = process.env.JWT_SECRET;

		if (!isPasswordCorrect || !secret) {
			return res.status(400).json({ message: "Неправильний пароль або логін" });
		}

		return res.status(200).json({
			id: user.get('id'),
			email: user.get('email'),
			username: user.get('username'),
			token: jwt.sign({ id: user.get('id') }, process.env.JWT_SECRET!, { expiresIn: '30d' }),
		});
	} catch (error) {
		console.log(error);

		return res.status(500).json({ message: "Щось пішло не так" });
	}
}

export const register = async (req: Request, res: Response) => {
	const { email, password, username } = req.body;
	try {
		const registeredUser = await Users.findOne({
			where: { email }
		});

		if (registeredUser) {
			return res.status(400).json({ message: "Користувач з таким Email вже існує" });
		}

		const salt = await bcrypt.genSalt(10);
		const hashedPassword = await bcrypt.hash(password, salt);

		const user = await Users.create({
			email,
			username,
			password: hashedPassword
		});

		const secret = process.env.JWT_SECRET;

		if (!user || !secret) {
			return res.status(400).json({ message: "Не вдалось створити користувача" });
		}
		return res.status(200).json({
			id: user.get('id'),
			email: user.get('email'),
			username: user.get('username'),
			token: jwt.sign({ id: user.get('id') }, process.env.JWT_SECRET!, { expiresIn: '30d' }),
		});

	} catch (error) {
		console.log(error);
		return res.status(500).json({ message: "Упс, щось пішло не так" });
	}
}

export const current = (req: Request, res: Response) => {
	return res.status(200).json(req);
}

module.exports = {
	login,
	register,
	current
};