/*
  Selcom M-Pesa sample integration (server-side):
  - This file shows how to initiate payment requests and handle webhooks from Selcom.
  - Replace placeholders with real Selcom credentials and endpoint URLs.
*/

const axios = require('axios');
const crypto = require('crypto');

const SELCOM_BASE = process.env.SELCOM_BASE_URL || 'https://payments.selcom.com';
const SELCOM_API_KEY = process.env.SELCOM_KEY || '';

async function initiateSTK(phone, amount, accountReference) {
  // Example payload - consult Selcom docs for exact fields required.
  const payload = {
    msisdn: phone,
    amount,
    account: accountReference
  };
  const res = await axios.post(`${SELCOM_BASE}/v1/payment/link`, payload, {
    headers: { Authorization: `Bearer ${SELCOM_API_KEY}` }
  });
  return res.data;
}

function verifySelcomWebhook(req) {
  // Example: Selcom may send HMAC header 'x-signature'
  const signature = req.headers['x-signature'] || '';
  const body = JSON.stringify(req.body);
  const secret = process.env.SELCOM_SECRET || '';
  const expected = crypto.createHmac('sha256', secret).update(body).digest('hex');
  return signature === expected;
}

module.exports = { initiateSTK, verifySelcomWebhook };
