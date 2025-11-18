const db = require('../database/knex');
const APIResponse = require('../utils/apiResponse');

const errorHandler = async (err, req, res, next) => {
  console.error("❌ Eror Handler", err.stack);

  // Log error to database
  try {
    const reqContext = `${req.method}:${req.originalUrl}`;

    await db('http_error_logs').insert({
      error_description: err.message,
      request_context: reqContext,
    });

  } catch (logError) {
    console.error('Failed to log error to DB:', logError);
  }


  // Send standard API response
  const statusCode = err.statusCode || 500;
  const message = 'Internal Server Error';

  res.status(statusCode).json(APIResponse.failed(message));
};

module.exports = errorHandler;
