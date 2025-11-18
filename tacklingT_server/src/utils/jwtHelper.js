const jwt = require("jsonwebtoken");
const jwtConfig = require('../config/jwt');

const SECRET_KEY = process.env.JWT_SECRET || "your-secret-key";

exports.generateToken = (userData) => {
    
  return jwt.sign(
                { userId: userData.id, email: userData.email, phoneNumber: userData.phone_number, roleId: userData.role_id, languageId: userData.language_id },
                jwtConfig.secret,
                { expiresIn: jwtConfig.expiresIn }
            )
};

exports.verifyToken = (token) => {
  try {
    return jwt.verify(token, SECRET_KEY);
  } catch (error) {
    return null;
  }
};
