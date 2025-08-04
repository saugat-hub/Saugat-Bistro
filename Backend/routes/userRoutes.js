// routes/userRoutes.js
import express from 'express';
import { adminLogin, register, login } from '../controllers/userController.js';

const router = express.Router();

router.post('/admin', adminLogin);
router.post('/register', register);
router.post('/login', login);

export default router;
