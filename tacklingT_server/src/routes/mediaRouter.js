const express = require('express');
const router = express.Router();
const mediaController = require('../controllers/mediaController');
const upload = require('../utils/multerConfig.js');

router.post('/upload', upload.single('file'), mediaController.uploadMedia),

module.exports = router;