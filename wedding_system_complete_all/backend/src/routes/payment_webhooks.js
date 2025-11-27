const express = require('express');
const router = express.Router();
const { verifySelcomWebhook } = require('../../payment/selcom_mpesa_sample');
const { verifyFlutterwave } = require('../../payment/flutterwave_sample');
const { Contribution } = require('../models');

router.post('/selcom', async (req, res) => {
  try {
    if(!verifySelcomWebhook(req)) return res.status(400).json({error:'Invalid signature'});
    const { transaction_id, amount, msisdn, reference, status } = req.body;
    // Update contribution record
    await Contribution.create({ weddingId: null, contributor_name: 'unknown', phone: msisdn, amount, payment_method: 'selcom', transaction_id, status });
    res.json({ received:true });
  } catch (err) { console.error(err); res.status(500).json({error:err.message}); }
});

router.post('/flutterwave', async (req, res) => {
  try {
    if(!verifyFlutterwave(req)) return res.status(400).json({error:'Invalid signature'});
    const { transaction_id, amount, customer } = req.body;
    await Contribution.create({ weddingId: null, contributor_name: customer?.name || 'unknown', phone: customer?.phone || null, amount, payment_method: 'flutterwave', transaction_id, status: 'success' });
    res.json({ received:true });
  } catch (err) { console.error(err); res.status(500).json({error:err.message}); }
});

module.exports = router;
