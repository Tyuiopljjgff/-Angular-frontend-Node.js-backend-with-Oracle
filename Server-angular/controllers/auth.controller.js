const crypto = require('crypto');
const bcrypt = require('bcryptjs');
const db = require('../models');

const { Clinic } = db;

const registerClinic = async (req, res) => {
  try {
    const { clinicName, email, plan, clinicType } = req.body;

    const existingClinic = await Clinic.findOne({ where: { email } });
    if (existingClinic) {
      return res.status(409).json({ 
        message: 'A clinic with this email already exists.' 
      });
    }

    const verificationToken = crypto.randomBytes(32).toString('hex');
    const verificationTokenExpiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

    const clinic = await Clinic.create({
      name: clinicName,
      email,
      plan,
      clinicType,
      isActive: false,
      verificationToken,
      verificationTokenExpiresAt,
      passwordHash: null
    });

    console.log(`Verification token for ${email}: ${verificationToken}`);

    res.status(201).json({
      message: 'Registration successful. Please check your email to set your password.',
      clinicId: clinic.id
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ 
      message: 'An error occurred during registration. Please try again later.' 
    });
  }
};

const setPassword = async (req, res) => {
  try {
    const { token, password } = req.body;

    const clinic = await Clinic.findOne({
      where: {
        verificationToken: token,
        isActive: false
      }
    });

    if (!clinic) {
      return res.status(400).json({ 
        message: 'Invalid or expired verification link.' 
      });
    }

    if (clinic.verificationTokenExpiresAt < new Date()) {
      return res.status(400).json({ 
        message: 'Verification link has expired. Please request a new one.' 
      });
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    await clinic.update({
      passwordHash,
      isActive: true,
      verificationToken: null,
      verificationTokenExpiresAt: null
    });

    res.status(200).json({
      message: 'Password set successfully. You can now login.'
    });
  } catch (error) {
    console.error('Set password error:', error);
    res.status(500).json({ 
      message: 'Failed to set password. Please request a new link.' 
    });
  }
};

module.exports = { registerClinic, setPassword };
