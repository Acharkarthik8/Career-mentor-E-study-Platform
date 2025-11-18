const User = require('../models/user');
const APIResponse = require('../utils/apiResponse');
const appConst = require('../constants/appConstants');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
// const { use } = require('react');
const jwtConfig = require('../config/jwt');
const Languages = require('../models/language')

module.exports = {

      updateLanguageById: async (req, res, next) => {
        try {

            const { languageName, languageCode } = req.body;
            const { languageId } = req.params;

            const response = await Languages.updateLanguageById({ languageId, languageName, languageCode });

            if (!response) {
                res.status(401).json(APIResponse.failed(appConst.MESSAGES.LANGUAGE_NOT_FOUND))
            }
            res.status(200).json(APIResponse.success(appConst.MESSAGES.UPDATED_SUCCESSFULLY));

        } catch (error) {
            next(error);
        }
    },

     deleteLanguageById: async (req, res, next) => {
        try {

            const { languageId } = req.params;

            const response = await Languages.deleteLanguageById({ languageId });

            if (!response) {
                res.status(401).json(APIResponse.failed(appConst.MESSAGES.LANGUAGE_NOT_FOUND));
            }
            res.status(200).json(APIResponse.success(appConst.MESSAGES.DELETED_SUCCESSFULLY));

        } catch (error) {
            next(error);
        }
    },

    addLanguage: async (req, res, next) => {

        const { lName, lCode } = req.body;

        try {
            console.log(lCode, lName);

            const existingLanguage = await Languages.findByLCode({ lCode });

            if (existingLanguage) {
                return res.status(400).json(APIResponse.failed(appConst.MESSAGES.LANGUAGE_ALREADY_FOUND))
            }

            const lang = await Languages.addLanguage({ lName, lCode });

            res.status(200).json(APIResponse.success(appConst.MESSAGES.REGISTER_SUCCESS));

        } catch (error) {
            next(error)
        }
    },

}
