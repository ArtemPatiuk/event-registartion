import { Request, Response } from 'express';
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken';
import Users from '../models/user/user.model';
import {token} from 'morgan'
import Tokens from '../models/token.model';

const TOKEN_EXPIRES_DAYS = 30
const saveToken = async (userId: string, jwtToken: string) => {
	const expiresAt = new Date(Date.now() + TOKEN_EXPIRES_DAYS * 24 * 60 * 60 * 1000);

	const existingToken = await Tokens.findOne({ where: { userId } });

	if (existingToken) {
		await existingToken.update({
			token: jwtToken,
			exp: expiresAt,
		});
	} else {
		await Tokens.create({
			token: jwtToken,
			exp: expiresAt,
			userId,
		});
	}
};

export const login = async (req: Request, res: Response) => {
	const { email, password } = req.body;

	try {
		const user = await Users.findOne({ where: { email } });
		if (!user) return res.status(400).json({ message: 'Користувача не знайдено' });

		const isPasswordCorrect = await bcrypt.compare(password, user.get('password') as string);
		if (!isPasswordCorrect) return res.status(400).json({ message: 'Неправильний пароль або логін' });

		const secret = process.env.JWT_SECRET!;
		const jwtToken = jwt.sign({ id: user.get('id') }, secret, { expiresIn: `${TOKEN_EXPIRES_DAYS}d` });

		await saveToken(user.get('id') as string, jwtToken);

		return res.status(200).json({
			id: user.get('id'),
			email: user.get('email'),
			username: user.get('username'),
			token: jwtToken,
		});
	} catch (error) {
		console.log(error);
		return res.status(500).json({ message: 'Щось пішло не так' });
	}
};

export const register = async (req: Request, res: Response) => {
	const { email, password, username } = req.body;

	try {
		const registeredUser = await Users.findOne({ where: { email } });
		if (registeredUser) return res.status(400).json({ message: 'Користувач з таким Email вже існує' });

		const hashedPassword = await bcrypt.hash(password, 10);

		const user = await Users.create({ email, username, password: hashedPassword });

		const secret = process.env.JWT_SECRET!;
		const jwtToken = jwt.sign({ id: user.get('id') }, secret, { expiresIn: `${TOKEN_EXPIRES_DAYS}d` });

		await saveToken(user.get('id') as string, jwtToken);

		return res.status(201).json({
			id: user.get('id'),
			email: user.get('email'),
			username: user.get('username'),
			token: jwtToken,
		});
	} catch (error) {
		console.log(error);
		return res.status(500).json({ message: 'Упс, щось пішло не так' });
	}
};

export const current = (req: Request, res: Response) => {
	// @ts-ignore
	const user = req.user;
	if (!user) {
		return res.status(401).json({ message: 'Не авторизований' });
	}
	return res.status(200).json(user);
};

module.exports = {
	login,
	register,
	current
};