/**
 * Mock Supplier API Service
 */

/**
 * Fetches available stock for a given product from a supplier.
 * In a real app, this would be an HTTP request to the supplier's API.
 * Here, we return a simulated random stock level.
 *
 * @param {string} supplierId - The ID of the supplier.
 * @param {number} productId - The ID of the product.
 * @returns {Promise<number>} The available stock at the supplier.
 */
async function fetchSupplierStock(supplierId, productId) {
  // Simulate network delay (50 - 200ms)
  const delay = Math.floor(Math.random() * 150) + 50;
  await new Promise(resolve => setTimeout(resolve, delay));

  // Simulate supplier stock levels.
  // Let's make it somewhat realistic: sometimes they have a lot, sometimes a little, sometimes 0.
  // We'll generate a random number between 0 and 50.
  // To test the "Supplier is out" condition more often, we'll give a higher chance to low numbers.

  const rand = Math.random();
  if (rand < 0.2) {
    // 20% chance they are completely out or very low (0-4)
    return Math.floor(Math.random() * 5);
  } else if (rand < 0.5) {
    // 30% chance they have some stock (5-15)
    return Math.floor(Math.random() * 11) + 5;
  } else {
    // 50% chance they have plenty of stock (16-50)
    return Math.floor(Math.random() * 35) + 16;
  }
}

/**
 * Calculates the supplier status based on local stock and supplier stock.
 *
 * @param {number} localStock
 * @param {number} reorderPoint
 * @param {number} supplierStock
 * @returns {string} Status ('Green', 'Yellow', 'Red')
 */
function calculateSupplierStatus(localStock, reorderPoint, supplierStock) {
  const isLocalStockLow = localStock <= reorderPoint;
  const isSupplierOut = supplierStock < 5;

  if (!isLocalStockLow) {
    return 'Green'; // High Local Stock
  } else if (isLocalStockLow && !isSupplierOut) {
    return 'Yellow'; // Low Local Stock but Supplier has plenty (Order now)
  } else {
    return 'Red'; // Low Local Stock and Supplier is out (Critical)
  }
}

module.exports = {
  fetchSupplierStock,
  calculateSupplierStatus
};
