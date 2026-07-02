const axios = require('axios');
const db = require('../models');

const { Payment } = db;

const PAYPAL_API = process.env.PAYPAL_MODE === 'live' 
  ? 'https://api-m.paypal.com' 
  : 'https://api-m.sandbox.paypal.com';

async function getPayPalAccessToken() {
  const auth = Buffer.from(
    `${process.env.PAYPAL_CLIENT_ID}:${process.env.PAYPAL_CLIENT_SECRET}`
  ).toString('base64');
  
  const response = await axios.post(
    `${PAYPAL_API}/v1/oauth2/token`,
    'grant_type=client_credentials',
    {
      headers: {
        'Authorization': `Basic ${auth}`,
        'Content-Type': 'application/x-www-form-urlencoded'
      }
    }
  );
  
  return response.data.access_token;
}

const createOrder = async (req, res) => {
  try {
    const { planId, amount, currency } = req.body;
    
    const accessToken = await getPayPalAccessToken();
    
    const response = await axios.post(
      `${PAYPAL_API}/v2/checkout/orders`,
      {
        intent: 'CAPTURE',
        purchase_units: [{
          amount: {
            currency_code: currency || 'USD',
            value: amount.toString()
          },
          description: `Plan: ${planId}`
        }]
      },
      {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        }
      }
    );

    res.json({
      orderId: response.data.id,
      status: response.data.status,
      approvalUrl: response.data.links?.find(link => link.rel === 'approve')?.href
    });
  } catch (error) {
    console.error('Create PayPal order error:', error.response?.data || error.message);
    res.status(500).json({ 
      message: 'Failed to create PayPal order.' 
    });
  }
};

const captureOrder = async (req, res) => {
  try {
    const { orderId } = req.body;
    
    const accessToken = await getPayPalAccessToken();
    
    const response = await axios.post(
      `${PAYPAL_API}/v2/checkout/orders/${orderId}/capture`,
      {},
      {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        }
      }
    );

    const captureData = response.data;
    const captureId = captureData.purchase_units?.[0]?.payments?.captures?.[0]?.id;
    
    // Record payment in database
    await Payment.create({
      clinicId: req.body.clinicId || 1,
      clinicEmail: captureData.payer?.email_address,
      planId: req.body.planId || 'unknown',
      amount: parseFloat(captureData.purchase_units?.[0]?.amount?.value || 0),
      currency: captureData.purchase_units?.[0]?.amount?.currency_code || 'USD',
      paypalOrderId: orderId,
      paypalCaptureId: captureId,
      paymentMethod: 'paypal',
      status: 'completed'
    });

    res.json({
      success: true,
      captureId,
      status: captureData.status
    });
  } catch (error) {
    console.error('Capture PayPal order error:', error.response?.data || error.message);
    res.status(500).json({ 
      message: 'Failed to capture PayPal payment.' 
    });
  }
};

module.exports = { createOrder, captureOrder };
