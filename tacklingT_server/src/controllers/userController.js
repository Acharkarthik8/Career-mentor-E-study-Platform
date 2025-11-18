const User = require('../models/user');
const APIResponse = require('../utils/apiResponse');
const appConst = require('../constants/appConstants');
const Languages = require('../models/language');
const UserService = require('../service/userService')

module.exports = {

    addUser: async (req, res, next) => {

        const { roleId, userName, email, password, phoneNumber, languageId } = req.body;

        try {
            //check if user already exists
            const existingUser = await User.findByEmail(email);

            if (existingUser) {
                return res.status(400).json(APIResponse.failed(appConst.MESSAGES.INVALID_EMAIL))
            }

            // create new user
            const user = await User.create({ userName, email, password, phoneNumber, roleId, languageId });

            res.status(200).json(APIResponse.success(appConst.MESSAGES.REGISTER_SUCCESS));

        } catch (error) {
            next(error)
        }
    },

    updateUserById: async (req, res, next) => {
        try {

            const { userName, email, phoneNumber, roleId, isActive, languageId } = req.body;
            const { userId } = req.params;


            const response = await User.updateUserById({ userId, userName, email, phoneNumber, roleId, isActive, languageId });
            if (!response) {
                res.status(401).json(APIResponse.failed(appConst.MESSAGES.USER_NOT_FOUND))
            }
            res.status(200).json(APIResponse.success(appConst.MESSAGES.UPDATED_SUCCESSFULLY));

        } catch (error) {
            next(error);
        }
    },

    deleteUserById: async (req, res, next) => {
        try {

            const { userId } = req.params;

            const response = await User.deleteUserById({ userId });

            if (!response) {
                res.status(401).json(APIResponse.failed(appConst.MESSAGES.USER_NOT_FOUND))
            }
            res.status(200).json(APIResponse.success(appConst.MESSAGES.DELETED_SUCCESSFULLY));

        } catch (error) {
            next(error);
        }
    },

    getAllUsers: async (req, res, next) => {
        try {
            const users = await User.getAllUsers();

            const userlist = users.map((u) => new User(u));
            res.status(200).json(APIResponse.send(userlist));
        } catch (error) {
            next(error);
        }
    },

    getAllRoles: async (req, res, next) => {
        try {
            const roleList = await User.getAllRoles();
            res.status(200).json(APIResponse.send(roleList));
        } catch (error) {
            next(error);
        }
    },

    getUserReadingList: async (req, res, next) => {
        try {
            const { userId } = req.user;
            const redingProgress = await UserService.listUserProgress({ userId });
            if (!redingProgress) {
                res.status(401).json(APIResponse.failed(appConst.MESSAGES.DATA_NOT_FOUND))
            }
            res.status(200).json(APIResponse.send(redingProgress));
        } catch (error) {
            next(error);
        }
    },

    getSaveUserReading: async (req, res, next) => {
        try {
            const { userId, courseId, chapterId } = req.body;

            const progressId = await UserService.getReadingProgressById({ userId, chapterId, courseId });

            if (progressId) {
                res.status(401).json(APIResponse.failed(appConst.MESSAGES.FAILED_TO_SAVE))
            } else {
                const readingId = await UserService.saveUserReading(req.body);
                if (!readingId) {
                    res.status(401).json(APIResponse.failed(appConst.MESSAGES.FAILED_TO_SAVE))
                }
                res.status(200).json(APIResponse.success(appConst.MESSAGES.COMPLETED_SUCCESSFULLY, readingId));
            }

        } catch (error) {
            next(error);
        }
    },

    getUserWorkSheetList: async (req, res, next) => {
        try {
            const { userId } = req.user;
            const workSheetList = await UserService.getquestionWithAnswerList({ userId });
            if (!workSheetList) {
                res.status(401).json(APIResponse.failed(appConst.MESSAGES.DATA_NOT_FOUND))
            }
            res.status(200).json(APIResponse.send(workSheetList));
        } catch (error) {
            next(error);
        }
    },

    getDashboardData: async (req, res, next) => {
        try {
            const data = await UserService.getDashboardData();
            res.status(200).json(APIResponse.send(data));
        } catch (error) {
            next(error);
        }
    },

    getCourseFilms: async (req, res, next) => {
        try {

            const data = await UserService.courseFilms();
            res.status(200).json(APIResponse.send(data));

        } catch (error) {
            next(error);
        }
    }
}