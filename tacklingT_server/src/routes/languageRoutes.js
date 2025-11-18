const express = require('express');
const router = express.Router();
const languageController = require('../controllers/languageController');

router.put('/update-language/:languageId', languageController.updateLanguageById);
router.put('/delete-language/:languageId', languageController.deleteLanguageById);
router.post('/add-language', languageController.addLanguage);

module.exports = router;