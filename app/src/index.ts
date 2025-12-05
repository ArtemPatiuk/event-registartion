import express, { Application, Request, Response } from 'express';
import { sequelize } from './config/db';
import userRoutes from './routes/user.route';
import bodyParser from 'body-parser';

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




const app: Application = express();
const PORT = 3000;

app.use(bodyParser.json());

app.use('/users', userRoutes);
// sequelize.authenticate()
// 	.then(() => console.log('DB connected'))
// 	.catch((err) => console.error(err));


app.get('/', (req: Request, res: Response) => {
	res.send('Hello!');
});

app.listen(PORT, () => {
	console.log(`Server running at http://localhost:${PORT}`);
});
