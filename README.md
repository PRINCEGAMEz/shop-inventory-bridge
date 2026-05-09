# Supplier-Aware Inventory Management System

A lightweight prototype for small shop owners to manage local inventory and visualize supplier stock in real-time. Built with Node.js, Express, Sequelize, SQLite, and vanilla HTML/JS with Tailwind CSS.

## Features
- Real-time fetching of mock supplier inventory data.
- Visual status indicators to help owners prioritize reorders based on both their local stock and the supplier's available stock.
- Single-page dashboard keeping things extremely lightweight.
- REST API for products.

## How to Run

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Start the server:**
   ```bash
   node src/index.js
   ```
   *Note: On the first run, the SQLite database (`database.sqlite`) will be created and seeded automatically with 10 mock products.*
3. **Open the Dashboard:**
   Visit `http://localhost:3000` in your web browser.

## Supplier Status Logic

The "Supplier Status" column dynamically indicates whether an item needs attention based on these thresholds:
- **Low Local Stock:** Local Stock <= Reorder Point.
- **Supplier Out:** Supplier Available Stock < 5.

**Statuses:**
- **Green (High Local Stock):** Local stock is above the reorder point.
- **Yellow (Order Now):** Local stock is low, but the supplier currently has plenty of stock (>= 5).
- **Red (Critical):** Local stock is low AND the supplier is out or very low (< 5).

## API Endpoints

### `GET /api/products`
Retrieves all products, including their dynamically calculated `supplier_available_stock` and `status`.
- **Response Format:** `Array` of product objects.

### `POST /api/products`
Creates a new product in the database.
- **Request Body:**
  ```json
  {
    "name": "String",
    "local_stock_count": "Number (optional, default: 0)",
    "reorder_point": "Number (optional, default: 5)",
    "supplier_id": "String"
  }
  ```
- **Response:** The newly created product object.

### `PUT /api/products/:id`
Updates an existing product by its ID.
- **Request Body:** Any subset of fields: `name`, `local_stock_count`, `reorder_point`, `supplier_id`.
- **Response:** The updated product object.
