require("dotenv").config();
const connectDB = require("./src/config/db");
connectDB();

const express = require("express");
const app = express();
const port = process.env.PORT || 5000;
const authRoutes = require("./src/routes/auth");
const bookRoutes = require("./src/routes/books");

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Library API Running");
});
app.use('/api/auth', authRoutes);
app.use('/api/books', bookRoutes);

app.listen(port, () => console.log(`Server running on port ${port}`));