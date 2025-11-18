class UserProgress {
  constructor(courseId, completedChapters = [], lastAccessedChapter = null) {
    this.courseId = courseId;
    this.completedChapters = completedChapters;
    this.lastAccessedChapter = lastAccessedChapter;
  }
}

module.exports = UserProgress;