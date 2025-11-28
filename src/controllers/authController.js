const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');


exports.register = async (req, res, next) => {
try {
const { username, email, password } = req.body;
const existing = await User.findOne({ email });
if (existing) return res.status(400).json({ error: 'Email already registered' });


const hashed = await bcrypt.hash(password, 10);
const user = new User({ username, email, password: hashed });
await user.save();
return res.status(201).json({ message: 'User created' });
} catch (err) {
next(err);
}
};


exports.login = async (req, res, next) => {
try {
const { email, password } = req.body;
const user = await User.findOne({ email });
if (!user) return res.status(400).json({ error: 'Invalid credentials' });


const match = await bcrypt.compare(password, user.password);
if (!match) return res.status(400).json({ error: 'Invalid credentials' });


const payload = { id: user._id, email: user.email };
const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '1h' });


return res.json({ token });
} catch (err) {
next(err);
}
};