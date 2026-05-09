/**
 * Simulates fetching available stock from a supplier API.
 * In a real application, this would make an HTTP request to the supplier.
 *
 * @param {string} supplierId
 * @param {number} productId
 * @returns {Promise<number>} available stock
 */
async function getSupplierStock(supplierId, productId) {
  // Simulate network delay (e.g. 50-150ms)
  const delay = Math.floor(Math.random() * 100) + 50;
  await new Promise(resolve => setTimeout(resolve, delay));

  // For simulation purposes, return a random stock count between 0 and 50.
  // Using the product ID to make the random stock deterministic for testing purposes can be tricky,
  // so we'll just return a random number.

  // Return random number between 0 and 50
  return Math.floor(Math.random() * 51);
}

module.exports = { getSupplierStock };
