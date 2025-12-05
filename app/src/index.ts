import express, { Application, Request, Response } from 'express';
import { sequelize } from './config/db';
import userRoutes from './routes/user';
import bodyParser from 'body-parser';
import cors from 'cors'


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
const PORT = process.env.PORT || 3000;
app.use(cors());
app.use(bodyParser.json());
app.use(express.urlencoded({ extended: false }));

app.use('/users', userRoutes);


app.listen(PORT, () => {
	console.log(`Server running at http://localhost:${PORT}`);
});
