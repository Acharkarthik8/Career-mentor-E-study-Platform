
const APIResponse = require('../utils/apiResponse');
const appConst = require('../constants/appConstants');
const Course = require('../models/courses');

module.exports = {

    getBaseCourse: async (req, res, next) => {
        try {

            const response = await Course.getBaseCourse();

            let baseCourseList = null;
            if (response != null) { baseCourseList = response.map((res) => new Course(res)); }

            if (!response) {
                res.status(401).json(APIResponse.failed(appConst.MESSAGES.DATA_NOT_FOUND))
            }
            res.status(200).json(APIResponse.send(baseCourseList? baseCourseList : null));

        } catch (error) {
            next(error);
        }
    },


    getSaveCourse: async (req, res, next) => {
        try {

            const { userId, email, languageId } = req.user;
            const { title, description, language_id, parent_course_id, isOptional } = req.body


            const response = await Course.saveCourse({ title, description, language_id, parent_course_id, userId, isOptional })


            if (!response) {
                res.status(401).json(APIResponse.failed(appConst.MESSAGES.FAILED_TO_SAVE))
            }
            res.status(200).json(APIResponse.send(response));

        } catch (error) {
            next(error);
        }
    },

    getSaveChapter: async (req, res, next) => {
        try {

            const { userId, email, languageId } = req.user;

            const response = await Course.saveChapter(req.body, { userId })

            if (!response) {
                res.status(401).json(APIResponse.failed(appConst.MESSAGES.FAILED_TO_SAVE))
            }
            res.status(200).json(APIResponse.send(response));

        } catch (error) {
            next(error);
        }
    },

    getCourseList: async (req, res, next) => {
        try {
            const { languageId } = req.body;
            const response = await Course.getCourseList({ languageId });

            if (!response) {
                res.status(401).json(APIResponse.failed(appConst.MESSAGES.DATA_NOT_FOUND))
            }
            res.status(200).json(APIResponse.send(response));

        } catch (error) {
            next(error);
        }
    },

    getUpdateCourse: async (req, res, next) => {
        try {

            const { courseId, title, description, language_id, parent_course_id, isOptional } = req.body;
            const response = await Course.updateCourse({ courseId, title, description, language_id, parent_course_id, isOptional });

            if (!response) {
                res.status(401).json(APIResponse.failed(appConst.MESSAGES.FAILED_TO_SAVE))
            }
            res.status(200).json(APIResponse.send(response));

        } catch (error) {
            next(error);
        }
    },


    getUpdateChapter: async (req, res, next) => {
        try {

            const response = await Course.updateChapter(req.body);

            if (!response) {
                res.status(401).json(APIResponse.failed(appConst.MESSAGES.FAILED_TO_SAVE))
            }
            res.status(200).json(APIResponse.success());

        } catch (error) {
            next(error);
        }
    },

    getDeleteCourse: async (req, res, next) => {
        try {

            const { courseId } = req.params;
            const response = await Course.deleteCourse({ courseId });

            if (!response) {
                res.status(401).json(APIResponse.failed(appConst.MESSAGES.DATA_NOT_FOUND))
            }
            res.status(200).json(APIResponse.success());

        } catch (error) {
            next(error);
        }
    },


    getDeleteChapter: async (req, res, next) => {
        try {

            const { chapterId } = req.params;
            const response = await Course.deleteChapter({ chapterId });

            if (!response) {
                res.status(401).json(APIResponse.failed(appConst.MESSAGES.DATA_NOT_FOUND))
            }
            res.status(200).json(APIResponse.success());

        } catch (error) {
            next(error);
        }
    },


    getLanguagesByPCourseId: async (req, res, next) => {
        try {
            const { parentCourseId } = req.body;
            const response = await Course.getLanguagesByParentCourseId({ parentCourseId });

            if (!response) {
                res.status(401).json(APIResponse.failed(appConst.MESSAGES.DATA_NOT_FOUND))
            }
            res.status(200).json(APIResponse.send(response));

        } catch (error) {
            next(error);
        }
    },
}
