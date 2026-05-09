# Supplier-Aware Inventory Management System

A lightweight, local inventory management system tailored for small shop owners. It tracks local stock levels and cross-references them with a simulated supplier API to provide actionable restocking recommendations.

## Features

- **Express & SQLite Backend**: Fast and lightweight local data storage.
- **Simulated Supplier API**: Calculates available stock randomly per request.
- **Dynamic Restock Statuses**:
  - **Green**: High Local Stock.
  - **Yellow**: Low Local Stock, but Supplier has stock (Order now).
  - **Red**: Low Local Stock and Supplier is out (Critical).
- **Clean Tailwind CSS Dashboard**: Simple, single-page interface served dynamically from the backend.

## Prerequisites

- Node.js (v14+ recommended)
- npm

## Setup & Running

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the application:**
   ```bash
   npm start
   ```
   *(Alternatively, run `node src/index.js`)*

3. **Access the Dashboard:**
   Open your browser and navigate to `http://localhost:3000`.

*Note: On the first run, the SQLite database (`database.sqlite`) is created, and it is automatically seeded with 10 mock products.*

## API Endpoints

### 1. `GET /api/products`
Fetches all products, checks their stock dynamically via the mock supplier API, and determines their supplier status.

**Response Example:**
```json
[
  {
    "id": 1,
    "name": "Organic Rice",
    "local_stock_count": 5,
    "reorder_point": 10,
    "supplier_id": "SUP-001",
    "supplier_available_stock": 25,
    "status": "Yellow"
  }
]
```

### 2. `POST /api/products`
Add a new product to the inventory.

**Request Body:**
```json
{
  "name": "Almond Milk",
  "local_stock_count": 15,
  "reorder_point": 5,
  "supplier_id": "SUP-002"
}
```

### 3. `PUT /api/products/:id`
Update existing product details.

**Request Body:**
```json
{
  "local_stock_count": 8
}
```

## Status Logic

The "Supplier Status" is calculated when the dashboard fetches data, ensuring the shop owner sees the most current simulated stock.

- **Low Local Stock** is defined as `local_stock_count <= reorder_point`.
- **Supplier Out** is defined as `supplier_available_stock < 5`.

- **Green**: Local stock is high.
- **Yellow**: Local stock is low, but the supplier has plenty (>= 5).
- **Red**: Local stock is low, AND the supplier is low/out (< 5).
