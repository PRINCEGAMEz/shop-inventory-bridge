const { DataTypes } = require('sequelize');
const { sequelize } = require('./db');

const Product = sequelize.define('Product', {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  local_stock_count: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
  },
  reorder_point: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 10,
  },
  supplier_id: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});

module.exports = { Product };
