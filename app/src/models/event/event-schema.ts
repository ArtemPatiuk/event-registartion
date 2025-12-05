import { body } from 'express-validator';

export const createEventSchema = [
	body('name')
		.trim()
		.notEmpty()
		.isString()
		.withMessage('Назва події є обов’язковою'),

	body('description')
		.optional()
		.isString()
		.withMessage('Опис події має бути текстом'),

	body('date')
		.notEmpty()
		.withMessage('Дата є обов’язковою.')
		.isISO8601()
		.withMessage('Дата має бути у форматі ISO8601'),

	body('location')
		.trim()
		.isString()
		.notEmpty()
		.withMessage('Локація є обов’язковою'),

	body('maxParticipants')
		.notEmpty()
		.withMessage('Поле maxParticipants є обов’язковим')
		.isInt({ min: 1 })
		.withMessage('maxParticipants має бути числом більше 0')
];

export const updateEventSchema = [
	body('name')
		.optional()
		.trim()
		.isString()
		.notEmpty()
		.withMessage('Назва не може бути пустою'),

	body('description')
		.optional()
		.isString()
		.withMessage('Опис має бути текстом'),

	body('date')
		.optional()
		.isISO8601()
		.withMessage('Дата має бути у форматі ISO8601'),

	body('location')
		.optional()
		.trim()
		.isString()
		.notEmpty()
		.withMessage('Локація не може бути пустою'),

	body('maxParticipants')
		.optional()
		.isInt({ min: 1,max:100 })
		.withMessage('maxParticipants має бути числом більше 0')
];
