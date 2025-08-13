const express = require('express');
const sequelize = require('./db/db');
const usersRouter = require('./routes/users');

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).send('<h1>Feed Backend is running</h1>');
});

app.use('/users', usersRouter);

// Start server
const PORT = 8080;
app.listen(PORT, async () => {
  console.log(`Server running on port ${PORT}`);

  try {
    await sequelize.authenticate();
    console.log('Database connected');
  } catch (error) {
    console.error('DB connection error:', error);
  }
});

module.exports = app;
