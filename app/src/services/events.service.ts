import Event from '../models/event/event.model'

export class EventsService {
	async getAll() {
		return await Event.findAll();
	}

	async getById(id: string) {
		const event = await Event.findByPk(id);
		return event;
	}

	async create(data: any) {
		return await Event.create(data);
	}

	async update(id: string, data: any) {
		const event = await Event.findByPk(id);
		if (!event) return null;

		await event.update(data);
		return event;
	}

	async delete(id: string) {
		const event = await Event.findByPk(id);
		if (!event) return false;

		await event.destroy();
		return true;
	}
}
