const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');


router.post('/add-user', userController.addUser);
router.put('/update-user/:userId', userController.updateUserById);
router.put('/delete-user/:userId', userController.deleteUserById);
router.get('/get-users', userController.getAllUsers);
router.get('/get-roles', userController.getAllRoles);
router.post('/save-reading-progress', userController.getSaveUserReading);
router.get('/get-user-progress', userController.getUserReadingList);
router.get('/get-worksheet', userController.getUserWorkSheetList);
router.get('/get-dashboard-data', userController.getDashboardData);
router.get('/get-course-films', userController.getCourseFilms);

module.exports = router;