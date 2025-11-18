const express = require('express');
const router = express.Router();
const questionController = require('../controllers/questionController');

router.post('/save-answer', questionController.getSaveQuestionAnswers);
router.post('/update-answer', questionController.getUpdateQuestionAnswers);
router.get('/get-answer', questionController.getUserAnswers);

module.exports = router;