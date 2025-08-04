import express from 'express';
import { makeReservation, getReservation } from '../controllers/reservationController.js';

const router = express.Router();



router.get('/', getReservation);
router.post('/', makeReservation);

export default router;
