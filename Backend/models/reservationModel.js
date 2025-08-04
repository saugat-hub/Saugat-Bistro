// models/Reservation.js
import { DataTypes } from 'sequelize';
import { sequelize } from '../config/db.js';

export const Reservation = sequelize.define('Reservation', {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  phone: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  date: {
    type: DataTypes.DATEONLY,  // stores only YYYY-MM-DD
    allowNull: false,
  },
  time: {
    type: DataTypes.TIME,  // stores HH:MM:SS
    allowNull: false,
  },
  guests: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  table_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  special_request: {
    type: DataTypes.TEXT,
    allowNull: true,
  }
}, {
  timestamps: true, // adds createdAt and updatedAt automatically
});

