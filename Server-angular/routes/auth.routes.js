import express from 'express';
import { registerClinic, setPassword } from '../controllers/auth.controller.js';
import { validateRegisterClinic, validateSetPassword } from '../middleware/validation.middleware.js';

const router = express.Router();

// POST /api/v1/auth/register-clinic
router.post('/register-clinic', validateRegisterClinic, registerClinic);

// POST /api/v1/auth/set-password
router.post('/set-password', validateSetPassword, setPassword);

export default router;
