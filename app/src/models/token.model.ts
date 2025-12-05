import { DataTypes } from 'sequelize';
import { sequelize } from '../config/db';

import Users from './user/user.model';

const Tokens = sequelize.define('tokens', {
	token: {
		type: DataTypes.STRING,
		primaryKey: true,
	},
	exp: {
		type: DataTypes.DATE,
		allowNull: false,
	},
	userId: {
		type: DataTypes.UUID,
		allowNull: false,
	},
}, {
	modelName: 'Token',
	tableName: 'tokens',
	timestamps: false,
});

Users.hasMany(Tokens, { foreignKey: 'userId', onDelete: 'CASCADE' });
Tokens.belongsTo(Users, { foreignKey: 'userId' });

export default Tokens;
