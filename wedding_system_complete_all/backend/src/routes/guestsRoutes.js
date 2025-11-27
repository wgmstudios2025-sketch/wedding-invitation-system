const express = require('express');
const router = express.Router();
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });
router.post('/upload', upload.single('file'), async (req, res) => {
  // TODO: parse CSV and insert guests into DB. For now return stub.
  res.json({ success:true, message: 'CSV uploaded to ' + req.file.path });
});
module.exports = router;
