
const APP_CONSTANTS = {
  HEADERS: {
    AUTHORIZATION: 'authorization',
    CONTENT_TYPE: 'content-type',
    X_AUTH_TOKEN: "X-Auth-Token",
    X_AUTH_REFRESH_TOKEN: "X-Auth-Refresh-Token",
    ACCESS_TOKEN_UNIQUE_ID: "Access-Token-Unique-Id"
  },
  TOKEN: {
    BEARER_PREFIX: 'Bearer ',
  },
  MESSAGES: {
    INVALID_TOKEN: 'Invalid or missing authorization token',
    UNAUTHORIZED: 'Unauthorized access',
    LOGIN_SUCCESS: 'Login successfull',
    REGISTER_SUCCESS: 'Added successfully',
    INVALID_EMAIL: 'Email already registered',
    INVALID_CRED: 'Invalid Credentials',
    CITY_NOT_FOUND: 'City not found',
    STATE_NOT_FOUND: 'State not found',
    COUNTRY_NOT_FOUND: 'Country not found',
    UPDATED_SUCCESSFULLY: 'Updated Successfully',
    DELETED_SUCCESSFULLY: 'Deleted Successfully',
    LANGUAGE_NOT_FOUND: 'Language not found',
    USER_NOT_FOUND: 'User not found',
    CITY_ALREADY_FOUND: 'entered city already exists',
    STATE_ALREADY_FOUND: 'entered state already exists',
    COUNTRY_ALREADY_FOUND: 'entered country already exists',
    LANGUAGE_ALREADY_FOUND: 'entered language already exists',
    MEDIA_UPLOAD_SUCCESSFULLY: 'Meadia upload successfully',
    DATA_NOT_FOUND: "Data not found",
    SUCCESSFULLY: "Laod Successfully",
    FAILED_TO_SAVE: "Failed to save",
    COMPLETED_SUCCESSFULLY: "Completed Successfully"
  }
};

module.exports = APP_CONSTANTS;
