const express = require('express');
const cors = require('cors');
const path = require('path');
const sequelize = require('./config/database');
const Product = require('./models/Product');
const productRoutes = require('./routes/products');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// Routes
app.use('/api/products', productRoutes);

async function startServer() {
  try {
    await sequelize.authenticate();
    console.log('Connection to SQLite has been established successfully.');

    // Sync models
    await sequelize.sync();

    // Seed database
    const seedDatabase = require('./config/seed');
    await seedDatabase();

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }
}

startServer();

module.exports = app;
