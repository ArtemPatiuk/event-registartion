import { Users } from '../models';
import Event from '../models/event/event.model'
import Participants from '../models/participant.model';

export class EventsService {

	async getAll() {
		return await Event.findAll({
			include: [
				{
					model: Participants,
					as: 'participants',
					attributes: ['userId', 'eventId'],
				}
			]
		});
	}


	async getById(id: string) {
		const event = await Event.findByPk(id, {
			include: [
				{
					model: Participants,
					as: 'participants',
					attributes: ['userId', 'eventId'],
				}
			]
		});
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

	async register(eventId: string, userId: string) {
		const event = await Event.findOne({ where: { id: eventId } });
		if (!event) throw new Error('Подію не знайдено');

		const currentCount = await Participants.count({
			where: { eventId }
		});

		const maxParticipants = event.get('maxParticipants') as number;

		if (currentCount >= maxParticipants) {
			throw new Error('Місця на подію заброньовані');
		}
		const isRegisterOnEvent = await Participants.findOne({
			where: { eventId, userId }
		});

		if (isRegisterOnEvent) throw new Error('Ви вже зареєстровались');

		return await Participants.create({
			eventId,
			userId
		});
	}

	async getUserEvents(userId: string) {
		return await Participants.findAll({
			where: { userId },
			include: [
				{
					model: Event,
					as: 'event'
				}
			]
		});
	}
}
