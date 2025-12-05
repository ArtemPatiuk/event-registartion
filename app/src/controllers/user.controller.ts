import { Request, Response } from "express";
import { UserService } from "../services/user.service";

const userService = new UserService();

export class UserController {

	async login(req: Request, res: Response) {
		const { email, password } = req.body;

		try {
			const user = await userService.login(email, password);
			if (!user) return res.status(400).json({ message: 'Користувача не знайдено' });
			return res.status(200).json(user);

		} catch (error: any) {
			console.error(error);
			return res.status(500).json({ message: "Щось пішло не так" });
		}
	}

	async register(req: Request, res: Response) {
		const { email, username, password } = req.body;

		try {
			const data = await userService.register(email, username, password);
			return res.status(201).json(data);

		} catch (error: any) {
			if (error.message === "EMAIL_EXISTS") {
				return res.status(400).json({ message: "Користувач з таким Email вже існує" });
			}

			console.error(error);
			return res.status(500).json({ message: "Упс, щось пішло не так" });
		}
	}

	async current(req: Request, res: Response) {
		// @ts-ignore
		const user = req.user;
		if (!user) return res.status(401).json({ message: "Не авторизований" });

		return res.status(200).json(userService.getCurrent(user));
	}
}
