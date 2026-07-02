import express from 'express';
import { createOrder, captureOrder } from '../controllers/payment.controller.js';

const router = express.Router();

// POST /api/v1/payments/create-order
router.post('/create-order', createOrder);

// POST /api/v1/payments/capture-order
router.post('/capture-order', captureOrder);

export default router;
