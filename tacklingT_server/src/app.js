const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const errorHandler = require('./middlewares/errorHandler');
const APIResponse = require('./utils/apiResponse');
const cityRoutes = require('./routes/cityRoutes');
const stateRoutes = require('./routes/stateRoute');
const countryRoutes = require('./routes/countryRoutes');
const languageRoutes = require('./routes/languageRoutes');
const mediaRoutes = require('./routes/mediaRouter');
const path = require('path');
const courseRoutes = require('./routes/courseRoutes');
const questionRouter = require('./routes/questionRouter');
const authMiddleware = require('./middlewares/authMiddleware');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization");
  res.header("Access-Control-Expose-Headers", "X-Auth-Token, X-Auth-Refresh-Token");
  next();
});

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// Open Routes
app.use('/api/auth', authRoutes);

app.use('/api/users', authMiddleware, userRoutes);
app.use('/api/city', authMiddleware, cityRoutes);
app.use('/api/state', authMiddleware, stateRoutes);
app.use('/api/country', authMiddleware, countryRoutes);
app.use('/api/language', authMiddleware, languageRoutes);

// media upload
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));
app.use('/api/media', authMiddleware, mediaRoutes);

app.use('/api/courses', authMiddleware, courseRoutes);
app.use('/api/question', authMiddleware, questionRouter);

// Health check
app.get('/api/health', (req, res) => {
  res.status(200).json(APIResponse.success("Server is runing"));
});

// Error handler
app.use(errorHandler);

module.exports = app;