import { body } from 'express-validator';

export const loginSchema = [
	body('email')
		.isEmail()
		.withMessage('Некоректна електронна адреса.'),
	body('password')
		.trim()
		.isLength({ min: 6 })
		.withMessage('Довжина пароля має бути більше 6-ти символів.')
];

export const registerSchema = [
	...loginSchema,
	body('username')
		.trim()
		.isLength({ min: 1 })
		.withMessage('Поле "Ім\'я" є обов\'язковим.')
];

module.exports = {
	loginSchema,
	registerSchema
};