import { DataTypes } from 'sequelize';
import { sequelize } from '../../config/db';


const Events = sequelize.define('events', {
	id: {
		type: DataTypes.UUID,
		defaultValue: DataTypes.UUIDV4,
		primaryKey: true,
	},
	name: {
		type: DataTypes.STRING,
		allowNull: false,
	},
	description: {
		type: DataTypes.TEXT,
	},
	date: {
		type: DataTypes.DATE,
		allowNull: false,
	},
	location: {
		type: DataTypes.STRING,
	},
	maxParticipants: {
		type: DataTypes.INTEGER,
		allowNull: false,
		defaultValue: 10,
	},
}, {
	modelName: 'Event',
	tableName: 'events',
	timestamps: true,
});

export default Events;
