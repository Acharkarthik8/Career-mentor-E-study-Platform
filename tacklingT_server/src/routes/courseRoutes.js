const express = require('express');
const router = express.Router();
const CourseController = require('../controllers/courseController')

router.get('/base', CourseController.getBaseCourse);
router.post('/save-course', CourseController.getSaveCourse);
router.post('/list-course', CourseController.getCourseList);
router.post('/update-course', CourseController.getUpdateCourse);
router.put('/delete-course/:courseId', CourseController.getDeleteCourse);
router.post('/save-chapter', CourseController.getSaveChapter);
router.post('/update-chapter', CourseController.getUpdateChapter);
router.post('/list-parent-course-lang', CourseController.getLanguagesByPCourseId);
router.put('/delete-chapter/:chapterId', CourseController.getDeleteChapter);

module.exports = router;