import { Request, Response } from 'express';
import { EventsService } from '../services/events.service';

const eventsService = new EventsService();

export class EventsController {

	async getAll(req: Request, res: Response) {
		const events = await eventsService.getAll();
		res.json(events);
	}

	async getById(req: Request, res: Response) {
		const event = await eventsService.getById(req.params.id);

		if (!event) {
			return res.status(404).json({ message: 'Подію не знайдено' });
		}

		res.json(event);
	}

	async create(req: Request, res: Response) {
		const event = await eventsService.create(req.body);
		res.status(201).json(event);
	}

	async update(req: Request, res: Response) {
		const event = await eventsService.update(req.params.id, req.body);

		if (!event) {
			return res.status(404).json({ message: 'Подію не знайдено' });
		}

		res.json(event);
	}

	async delete(req: Request, res: Response) {
		const deleted = await eventsService.delete(req.params.id);

		if (!deleted) {
			return res.status(404).json({ message: 'Подію не знайдено' });
		}

		res.json({ message: 'Успішно видалено' });
	}

}
