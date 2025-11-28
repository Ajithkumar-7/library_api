const { body } = require('express-validator');


exports.registerValidator = [
body('username').isString().isLength({ min: 3, max: 30 }).withMessage('username 3-30 chars'),
body('email').isEmail().withMessage('invalid email'),
body('password').isLength({ min: 6 }).withMessage('password min 6 chars'),
];


exports.loginValidator = [
body('email').isEmail().withMessage('invalid email'),
body('password').exists().withMessage('password required'),
];