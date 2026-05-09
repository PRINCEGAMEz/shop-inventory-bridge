const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const { fetchSupplierStock, calculateSupplierStatus } = require('../services/supplierService');

// GET /api/products - Get all products with supplier status
router.get('/', async (req, res) => {
  try {
    const products = await Product.findAll();

    // Fetch supplier stock and calculate status for each product
    const productsWithStatus = await Promise.all(products.map(async (product) => {
      const supplierStock = await fetchSupplierStock(product.supplier_id, product.id);
      const status = calculateSupplierStatus(product.local_stock_count, product.reorder_point, supplierStock);

      // Return a plain object to add custom fields
      return {
        ...product.toJSON(),
        supplier_available_stock: supplierStock,
        status: status
      };
    }));

    res.json(productsWithStatus);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/products - Create a new product
router.post('/', async (req, res) => {
  try {
    const { name, local_stock_count, reorder_point, supplier_id } = req.body;

    if (!name || !supplier_id) {
      return res.status(400).json({ error: 'Name and supplier_id are required' });
    }

    const product = await Product.create({
      name,
      local_stock_count: local_stock_count || 0,
      reorder_point: reorder_point || 5,
      supplier_id
    });

    res.status(201).json(product);
  } catch (error) {
    console.error('Error creating product:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// PUT /api/products/:id - Update an existing product
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, local_stock_count, reorder_point, supplier_id } = req.body;

    const product = await Product.findByPk(id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // Update fields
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

module.exports = router;
