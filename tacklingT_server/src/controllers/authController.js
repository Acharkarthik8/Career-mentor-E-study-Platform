const User = require('../models/user');
const APIResponse = require('../utils/apiResponse');
const appConst = require('../constants/appConstants');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
// const { use } = require('react');
const jwtConfig = require('../config/jwt');
const Languages = require('../models/language');
const { generateToken } = require('../utils/jwtHelper');

module.exports = {

    loginUser: async (req, res, next) => {

        try {

            const { email, password } = req.body;

            const userData = await User.findUserByEmail(email);
            if (!userData) return res.status(401).json(APIResponse.failed(appConst.MESSAGES.INVALID_CRED));

            const isMatch = await bcrypt.compare(password, userData.password);
            if (!isMatch) return res.status(401).json(APIResponse.failed(appConst.MESSAGES.INVALID_CRED));

            const token = generateToken(userData)

            res.setHeader(appConst.HEADERS.X_AUTH_TOKEN, `Bearer ${token}`);


            // update lanugaeId
            // await User.insertLangToUser(languageId, userData.id);

            // Wrap user data into a model
            const user = new User(userData);

            res.status(200).json(APIResponse.success(appConst.MESSAGES.LOGIN_SUCCESS, user.toJSON()));
        } catch (error) {
            next(error)
        }
    },

    registerUser: async (req, res, next) => {
        const { userName, email, password, phone, roleId, languageId } = req.body;

        try {
            //check if user already exists
            const existingUser = await User.findByEmail(email);

            if (existingUser) {
                return res.status(400).json(APIResponse.failed(appConst.MESSAGES.INVALID_EMAIL))
            }

            // create new user
            const user = await User.create({ userName, email, password, phone, roleId, languageId });

            res.status(200).json(APIResponse.success(appConst.MESSAGES.REGISTER_SUCCESS));

        } catch (error) {
            next(error)
        }
    },

    getLanguages: async (req, res, next) => {
        try {
            const languages = await Languages.getLanguageList();
            res.status(200).json(APIResponse.send(languages));
        } catch (error) {
            next(error);
        }
    },

}
