import express from 'express';
import { Users, Events, Participants } from './models';
import eventsRouter from './routes/events.routes'

import userRoutes from './routes/user.routes';
import bodyParser from 'body-parser';
import cors from 'cors'
import { sequelize } from './config/db';

(async () => {
	try {
		await sequelize.authenticate();
		console.log('DB connected');

		await sequelize.sync({ alter: true });
		console.log('All models were synchronized successfully');
	} catch (error) {
		console.error('Unable to connect to the database:', error);
	}
})();
const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.urlencoded({ extended: false }));

app.use('/users', userRoutes);
app.use('/events', eventsRouter);

app.listen(3000, () => console.log('Server running on port 3000'));
