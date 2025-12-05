import { Router } from 'express';
import { auth } from '../middlewares/auth';

import {registerParticipant,getUserRegisteredEvents,} from '../controllers/participants.controller';

const router = Router();

router.post('/register', auth, registerParticipant);
router.get('/my-events', auth, getUserRegisteredEvents);


export default router;
