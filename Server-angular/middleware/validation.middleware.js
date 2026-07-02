import { body, validationResult } from 'express-validator';

export const validateRegisterClinic = [
  body('clinicName')
    .trim()
    .notEmpty().withMessage('Clinic name is required')
    .isLength({ max: 100 }).withMessage('Clinic name must not exceed 100 characters'),
  body('email')
    .trim()
    .isEmail().withMessage('Valid email is required')
    .normalizeEmail()
    .isLength({ max: 254 }).withMessage('Email must not exceed 254 characters'),
  body('plan')
    .trim()
    .notEmpty().withMessage('Plan is required')
    .isIn(['full', 'basic']).withMessage('Plan must be full or basic'),
  body('clinicType')
    .trim()
    .notEmpty().withMessage('Clinic type is required')
    .isIn(['veterinary', 'other']).withMessage('Clinic type must be veterinary or other'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];

export const validateSetPassword = [
  body('token')
    .trim()
    .notEmpty().withMessage('Token is required'),
  body('password')
    .isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];
