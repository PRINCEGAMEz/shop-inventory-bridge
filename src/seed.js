const { Product } = require('./models');

const mockProducts = [
  { name: 'Organic Rice', local_stock_count: 5, reorder_point: 10, supplier_id: 'SUP-001' },
  { name: 'Dairy Milk', local_stock_count: 20, reorder_point: 15, supplier_id: 'SUP-002' },
  { name: 'Cooking Oil', local_stock_count: 2, reorder_point: 5, supplier_id: 'SUP-001' },
  { name: 'Wheat Flour', local_stock_count: 50, reorder_point: 20, supplier_id: 'SUP-003' },
  { name: 'Canned Beans', local_stock_count: 8, reorder_point: 10, supplier_id: 'SUP-002' },
  { name: 'Fresh Apples', local_stock_count: 3, reorder_point: 20, supplier_id: 'SUP-004' },
  { name: 'Whole Wheat Bread', local_stock_count: 12, reorder_point: 10, supplier_id: 'SUP-005' },
  { name: 'Ground Coffee', local_stock_count: 15, reorder_point: 5, supplier_id: 'SUP-006' },
  { name: 'Green Tea', local_stock_count: 4, reorder_point: 15, supplier_id: 'SUP-006' },
  { name: 'Pasta', local_stock_count: 30, reorder_point: 10, supplier_id: 'SUP-007' }
];

async function seedDatabase() {
  const count = await Product.count();
  if (count === 0) {
    console.log('Seeding database with mock products...');
    await Product.bulkCreate(mockProducts);
    console.log('Database seeded successfully.');
  } else {
    console.log('Database already seeded.');
  }
}

module.exports = { seedDatabase };
