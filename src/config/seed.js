const Product = require('../models/Product');

const seedProducts = [
  { name: 'Organic Rice', local_stock_count: 10, reorder_point: 5, supplier_id: 'SUP-001' },
  { name: 'Dairy Milk', local_stock_count: 2, reorder_point: 5, supplier_id: 'SUP-002' },
  { name: 'Cooking Oil', local_stock_count: 8, reorder_point: 3, supplier_id: 'SUP-001' },
  { name: 'Whole Wheat Bread', local_stock_count: 15, reorder_point: 10, supplier_id: 'SUP-003' },
  { name: 'Free Range Eggs', local_stock_count: 4, reorder_point: 12, supplier_id: 'SUP-002' },
  { name: 'Almond Butter', local_stock_count: 3, reorder_point: 4, supplier_id: 'SUP-004' },
  { name: 'Green Tea', local_stock_count: 20, reorder_point: 8, supplier_id: 'SUP-005' },
  { name: 'Canned Beans', local_stock_count: 1, reorder_point: 10, supplier_id: 'SUP-001' },
  { name: 'Pasta', local_stock_count: 12, reorder_point: 15, supplier_id: 'SUP-003' },
  { name: 'Tomato Sauce', local_stock_count: 5, reorder_point: 5, supplier_id: 'SUP-003' },
];

async function seedDatabase() {
  try {
    const count = await Product.count();
    if (count === 0) {
      console.log('Database is empty. Seeding products...');
      await Product.bulkCreate(seedProducts);
      console.log('Seeding completed successfully.');
    } else {
      console.log('Database already contains products. Skipping seeding.');
    }
  } catch (error) {
    console.error('Error seeding database:', error);
  }
}

module.exports = seedDatabase;
