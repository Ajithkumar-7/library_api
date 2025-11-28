const Book = require('../models/Book');


exports.createBook = async (req, res, next) => {
try {
const { title, author, publishedYear, genre, stock } = req.body;
const book = new Book({ title, author, publishedYear, genre, stock });
await book.save();
return res.status(201).json(book);
} catch (err) {
next(err);
}
};


exports.getBooks = async (req, res, next) => {
try {
const { genre, author, minYear, available } = req.query;
const limit = parseInt(req.query.limit, 10) || 10;
const offset = parseInt(req.query.offset, 10) || 0;


const filter = {};
if (genre) filter.genre = genre;
if (author) filter.author = author;
if (minYear) filter.publishedYear = { $gte: parseInt(minYear, 10) };
if (available === 'true' || available === true) filter.stock = { $gt: 0 };


const [total, books] = await Promise.all([
Book.countDocuments(filter),
Book.find(filter).skip(offset).limit(limit).sort({ createdAt: -1 }),
]);


return res.json({ total, limit, offset, books });
} catch (err) {
next(err);
}
};


exports.checkoutBook = async (req, res, next) => {
try {
const bookId = req.params.id;
const book = await Book.findById(bookId);
if (!book) return res.status(404).json({ error: 'Book not found' });
if (book.stock <= 0) return res.status(400).json({ error: 'Book out of stock' });


book.stock -= 1;
await book.save();
return res.json(book);
} catch (err) {
next(err);
}
};