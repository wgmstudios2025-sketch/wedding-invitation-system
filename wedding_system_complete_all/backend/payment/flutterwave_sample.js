/*
  Flutterwave webhook verification sample.
  - Verify signature using FLW_SECRET_HASH (available in your Flutterwave dashboard)
*/
const crypto = require('crypto');

function verifyFlutterwave(req) {
  const signature = req.headers['verif-hash'] || req.headers['x-flutterwave-signature'] || '';
  const secret = process.env.FLUTTERWAVE_SECRET || '';
  const body = JSON.stringify(req.body);
  const expected = crypto.createHash('sha256').update(secret + body).digest('hex');
  // Note: Flutterwave verification varies by SDK; consult docs. This is a sample.
  return signature === expected;
}

module.exports = { verifyFlutterwave };
