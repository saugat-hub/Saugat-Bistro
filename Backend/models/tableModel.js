// models/Table.js
import { DataTypes } from 'sequelize';
import { sequelize } from '../config/db.js';

export const Table = sequelize.define('Table', {
  number: {
    type: DataTypes.INTEGER,
    allowNull: false,
    unique: true
  },
  capacity: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM('available', 'reserved', 'occupied'),
    defaultValue: 'available'
  }
}, {
  timestamps: true
});

export default Table; 