import express from 'express';
import { submitContact, getContacts } from '../controllers/contactController.js';
import adminAuth from '../middleware/adminAuth.js';

const router = express.Router();

router.post('/submit', submitContact);
router.get('/list', adminAuth, getContacts);

export default router; 