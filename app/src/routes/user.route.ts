import { Router, Request, Response } from 'express';
import Users from '../models/user.model';
const router = Router();

router.post('/', async (req: Request, res: Response) => {
	try {
		const { username, email, password } = req.body;

		const newUser = await Users.create({
			username,
			email,
			password,
		});

		res.status(201).json({ message: 'Успішно створено', newUser });
	} catch (err) {
		console.error(err);
		res.status(500).json({ message: 'Помилка при створенні користувача', error: err });
	}
});

export default router;
