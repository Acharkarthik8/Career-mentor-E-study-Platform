const express = require('express');
const router = express.Router();
const cityController = require('../controllers/cityController');

router.get('/get-cities', cityController.getCities);
router.put('/update-city/:cityId', cityController.updateCityById);
router.put('/delete-city/:cityId', cityController.deleteCityById);
router.post('/add-city', cityController.addCity);


module.exports = router;