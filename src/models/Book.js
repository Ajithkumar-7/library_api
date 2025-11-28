const mongoose = require('mongoose');


const bookSchema = new mongoose.Schema({
title: { type: String, required: true, trim: true },
author: { type: String, required: true, trim: true },
publishedYear: { type: Number },
genre: { type: String, default: 'General' },
stock: { type: Number, required: true, min: 0 },
}, { timestamps: true });


module.exports = mongoose.model('Book', bookSchema);