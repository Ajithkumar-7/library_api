const { body, param, query } = require('express-validator');


exports.createBookValidator = [
body('title').isString().notEmpty().withMessage('title required'),
body('author').isString().notEmpty().withMessage('author required'),
body('publishedYear')
.optional()
.isInt({ min: 0, max: new Date().getFullYear() })
.withMessage('invalid publishedYear'),
body('genre').optional().isString(),
body('stock').isInt({ min: 0 }).withMessage('stock must be a positive integer'),
];


exports.checkoutValidator = [
param('id').isMongoId().withMessage('invalid book id'),
];


exports.getBooksValidator = [
query('minYear').optional().isInt(),
query('available').optional().isBoolean().toBoolean(),
query('limit').optional().isInt({ min: 1 }).toInt(),
query('offset').optional().isInt({ min: 0 }).toInt(),
];