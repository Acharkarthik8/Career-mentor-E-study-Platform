const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// open routes
router.post('/register', authController.registerUser);
router.post('/login', authController.loginUser);
router.get('/get-languages', authController.getLanguages);


module.exports = router;