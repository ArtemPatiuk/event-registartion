import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import Users from "../models/user/user.model";
import Tokens from "../models/token.model";

const TOKEN_EXPIRES_DAYS = 30;

export class UserService {

	private generateToken(userId: string) {
		const secret = process.env.JWT_SECRET!;
		return jwt.sign({ id: userId }, secret, { expiresIn: `${TOKEN_EXPIRES_DAYS}d` });
	}

	private async saveToken(userId: string, token: string) {
		const expiresAt = new Date(Date.now() + TOKEN_EXPIRES_DAYS * 24 * 60 * 60 * 1000);

		const existingToken = await Tokens.findOne({ where: { userId } });

		if (existingToken) {
			await existingToken.update({ token, exp: expiresAt });
			return existingToken;
		}

		return await Tokens.create({
			token,
			exp: expiresAt,
			userId,
		});
	}

	async login(email: string, password: string) {
		const user = await Users.findOne({ where: { email } });
		if (!user) throw new Error("Користувача не знайдено");

		const isPasswordCorrect = await bcrypt.compare(password, user.get("password") as string);
		if (!isPasswordCorrect) throw new Error('Неправильний пароль або логін');

		const token = this.generateToken(user.get("id") as string);
		await this.saveToken(user.get("id") as string, token);

		return {
			id: user.get("id"),
			email: user.get("email"),
			username: user.get("username"),
			token,
		};
	}

	async register(email: string, username: string, password: string) {
		const registeredUser = await Users.findOne({ where: { email } });
		if (registeredUser) throw new Error('Користувач з таким Email вже існує');

		const hashedPassword = await bcrypt.hash(password, 10);

		const user = await Users.create({
			email,
			username,
			password: hashedPassword,
		});

		const token = this.generateToken(user.get("id") as string);
		await this.saveToken(user.get("id") as string, token);

		return {
			id: user.get("id"),
			email: user.get("email"),
			username: user.get("username"),
			token,
		};
	}

	getCurrent(user: any) {
		return user;
	}
}
