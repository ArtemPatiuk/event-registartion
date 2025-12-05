import { DataTypes } from 'sequelize';
import { sequelize } from '../config/db';
import Users from './user/user.model';
import Events from './event/event.model';

const Participants = sequelize.define('participants', {
	id: {
		type: DataTypes.UUID,
		defaultValue: DataTypes.UUIDV4,
		primaryKey: true,
	},
	userId: {
		type: DataTypes.UUID,
		allowNull: false,
	},
	eventId: {
		type: DataTypes.UUID,
		allowNull: false,
	},
}, {
	modelName: 'Participant',
	tableName: 'participants',
	timestamps: true,
});

Users.hasMany(Participants, { foreignKey: 'userId', onDelete: 'CASCADE' });
Participants.belongsTo(Users, { foreignKey: 'userId' });

Events.hasMany(Participants, { foreignKey: 'eventId', onDelete: 'CASCADE' });
Participants.belongsTo(Events, { foreignKey: 'eventId' });

export default Participants;
