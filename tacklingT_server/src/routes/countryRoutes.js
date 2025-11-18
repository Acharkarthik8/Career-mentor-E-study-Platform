const express = require('express');
const router = express.Router();
const countryController = require('../controllers/countryController');
const { addCountry } = require('../models/country');

router.get('/get-countries', countryController.getCountries);
router.put('/update-country/:countryId', countryController.updateCountryById);
router.put('/delete-country/:countryId', countryController.deleteCountryById);
router.post('/add-country', countryController.addCountry);

module.exports = router;