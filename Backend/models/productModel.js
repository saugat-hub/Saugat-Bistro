// models/Product.js
import { DataTypes } from 'sequelize';
import { sequelize } from '../config/db.js';
const Product = sequelize.define('Product', {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  price: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
  },
  category: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  image: {
    type: DataTypes.STRING,
  },
  date: {
    type: DataTypes.BIGINT,
    defaultValue: () => Date.now(),
  },
}, {
  timestamps: true, // createdAt and updatedAt will be handled automatically
});


export default Product;
