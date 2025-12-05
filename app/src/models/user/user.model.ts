import { DataTypes } from 'sequelize';
import { sequelize } from '../../config/db';

export enum Role {
	USER = 'USER',
	ADMIN = 'ADMIN',
}

const Users = sequelize.define('users', {
	id: {
		type: DataTypes.UUID,
		defaultValue: DataTypes.UUIDV4,
		primaryKey: true,
	},
	username: {
		type: DataTypes.STRING,
		allowNull: false,
	},
	email: {
		type: DataTypes.STRING,
		unique: true,
		allowNull: false,
	},
	password: {
		type: DataTypes.STRING,
		allowNull: false,
	},
	roles: {
		type: DataTypes.ARRAY(DataTypes.STRING),
		allowNull: false,
		defaultValue: [Role.USER],
	},
}, {
	modelName: 'User',
	tableName: 'users',
	timestamps: true,
});

export default Users;
