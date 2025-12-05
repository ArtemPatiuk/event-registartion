import { Router } from 'express';
import { EventsController } from '../controllers/events.controller';
import { createEventSchema, updateEventSchema } from '../models/event/event-schema';
import { validation } from '../middlewares/validation';

const router = Router();
const controller = new EventsController();

router.get('/', controller.getAll.bind(controller));
router.get('/:id', controller.getById.bind(controller));
router.post('/', createEventSchema, validation, controller.create.bind(controller));
router.put('/:id', updateEventSchema, validation, controller.update.bind(controller));
router.delete('/:id', controller.delete.bind(controller));

export default router;
