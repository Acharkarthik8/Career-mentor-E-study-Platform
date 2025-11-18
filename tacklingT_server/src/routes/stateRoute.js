const express = require('express');
const router = express.Router();
const stateController = require('../controllers/stateController');

router.get('/get-states', stateController.getStates);
router.put('/update-state/:stateId', stateController.updateStateById);
router.put('/delete-state/:stateId', stateController.deleteStateById);
router.post('/add-state', stateController.addState);


module.exports = router;