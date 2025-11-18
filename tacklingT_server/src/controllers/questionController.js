
const QuestionService = require('../service/questionService');
const APIResponse = require('../utils/apiResponse');
const appConst = require('../constants/appConstants');

module.exports = {

    getSaveQuestionAnswers: async (req, res, next) => {
        try {
            const { userId } = req.user;
            const response = await QuestionService.saveUserAnswers(req.body, { userId })

            if (!response) {
                res.status(401).json(APIResponse.failed(appConst.MESSAGES.FAILED_TO_SAVE));
            }

            res.status(200).json(APIResponse.success(appConst.MESSAGES.COMPLETED_SUCCESSFULLY, response));

        } catch (error) {
            next(error);
        }
    },

    getUpdateQuestionAnswers: async (req, res, next) => {
        try {
            const { userId } = req.user;
            const response = await QuestionService.updateUserAnswers(req.body, { userId })

            if (!response) {
                res.status(401).json(APIResponse.failed(appConst.MESSAGES.FAILED_TO_SAVE));
            }

            res.status(200).json(APIResponse.send(response));

        } catch (error) {
            next(error);
        }
    },

       getUserAnswers: async (req, res, next) => {
        try {
            const { userId } = req.user;
            const { chapterId } = req.query;
            
            const response = await QuestionService.userAnswerByChapterId({userId, chapterId})
        
            if (!response) {
                res.status(401).json(APIResponse.failed(appConst.MESSAGES.DATA_NOT_FOUND));
            }

            res.status(200).json(APIResponse.send(response));

        } catch (error) {
            next(error);
        }
    }

}