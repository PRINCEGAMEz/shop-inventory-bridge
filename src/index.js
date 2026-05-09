const express = require('express');
const path = require('path');
const { sequelize } = require('./db');
const { Product } = require('./models');
const { seedDatabase } = require('./seed');
const { getSupplierStock } = require('./supplier');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

// API ENDPOINTS

// GET /api/products
app.get('/api/products', async (req, res) => {
  try {
    const products = await Product.findAll();

    // Calculate supplier status on the fly
    const productsWithStatus = await Promise.all(products.map(async (p) => {
      const product = p.toJSON();
      const supplierStock = await getSupplierStock(product.supplier_id, product.id);

      product.supplier_available_stock = supplierStock;

      const isLocalLow = product.local_stock_count <= product.reorder_point;
      const isSupplierOut = supplierStock < 5;

      if (!isLocalLow) {
        product.status = 'Green';
      } else if (isLocalLow && !isSupplierOut) {
        product.status = 'Yellow';
      } else {
        // isLocalLow && isSupplierOut
        product.status = 'Red';
      }

      return product;
    }));

    res.json(productsWithStatus);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/products
app.post('/api/products', async (req, res) => {
  try {
    const { name, local_stock_count, reorder_point, supplier_id } = req.body;

    if (!name || !supplier_id) {
      return res.status(400).json({ error: 'Name and supplier_id are required' });
    }

    const product = await Product.create({
      name,
      local_stock_count: local_stock_count || 0,
      reorder_point: reorder_point || 10,
      supplier_id
    });

    res.status(201).json(product);
  } catch (error) {
    console.error('Error creating product:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// PUT /api/products/:id
app.put('/api/products/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, local_stock_count, reorder_point, supplier_id } = req.body;

    const product = await Product.findByPk(id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // Update only provided fields
    if (name !== undefined) product.name = name;
    if (local_stock_count !== undefined) product.local_stock_count = local_stock_count;
    if (reorder_point !== undefined) product.reorder_point = reorder_point;
    if (supplier_id !== undefined) product.supplier_id = supplier_id;

    await product.save();
    res.json(product);
  } catch (error) {
    console.error('Error updating product:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Initialize DB and start server
async function start() {
  try {
    await sequelize.sync(); // Creates tables if they don't exist
    await seedDatabase();
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
  }
}

start();
