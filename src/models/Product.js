const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Product = sequelize.define('Product', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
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
    defaultValue: 5,
  },
  supplier_id: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});

module.exports = Product;
