// controllers/reservationController.js
import { Reservation } from "../models/reservationModel.js";

export const getReservation = async (req, res) => {
  try {
    const reservations = await Reservation.findAll();  
    res.json({ success: true, reservations });
  } catch (error) {
    console.error('Error fetching reservations:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching reservations',
      error: error.message
    });
  }
};

export const makeReservation = async (req, res) => {
  try {
    const { name, email, phone, date, time, guests, table_id, special_request } = req.body;

    // Check for missing required fields
    if (!name || !email || !phone || !date || !time || !guests || !table_id) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: name, email, phone, date, time, guests, or table_id'
      });
    }

    // Create new reservation
    const reservation = await Reservation.create({
      name,
      email,
      phone,
      date,
      time,
      guests,
      table_id,
      special_request: special_request || ''
    });

    res.status(201).json({
      success: true,
      message: 'Reservation successful',
      reservation
    });

  } catch (error) {
    console.error('Error making reservation:', error);
    res.status(500).json({
      success: false,
      message: 'Error making reservation',
      error: error.message
    });
  }
};
