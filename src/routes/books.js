const express = require('express');
const router = express.Router();
const { createBook, getBooks, checkoutBook } = require('../controllers/bookController');


const auth = (req, res, next) => {
  next();
};

router.post('/', auth, createBook); 
router.get('/', getBooks);
router.post('/:id/checkout', auth, checkoutBook);

module.exports = router;
