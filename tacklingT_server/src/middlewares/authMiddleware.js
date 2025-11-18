
const jwt = require('jsonwebtoken');
const APP_CONSTANTS = require('../constants/appConstants');
const APIResponse = require('../utils/apiResponse');
const { verifyToken } = require('../utils/jwtHelper');

const authMiddleware = (req, res, next) => {
    const tokenHeader = req.headers[APP_CONSTANTS.HEADERS.AUTHORIZATION];

    if (!tokenHeader || !tokenHeader.startsWith(APP_CONSTANTS.TOKEN.BEARER_PREFIX)) {
        return res.status(401).json(APIResponse.failed(APP_CONSTANTS.MESSAGES.INVALID_TOKEN));
    }

    const token = tokenHeader.split(' ')[1];
    try {
        const decoded = verifyToken(token)
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json(APIResponse.failed(APP_CONSTANTS.MESSAGES.UNAUTHORIZED));
    }
};
module.exports = authMiddleware;
