class UserReading {
  constructor({userId, courseId, chapterId, lastReadAt = Date.now(), isCompleted = 0}) {
    this.userId = userId;
    this.courseId = courseId;
    this.chapterId = chapterId;
    this.lastReadAt = lastReadAt;
    this.isCompleted = isCompleted;
  }

  toJSON() {
    return {
      userId: this.userId,
      courseId: this.courseId,
      chapterId: this.chapterId,
      lastReadAt: this.lastReadAt,
      isCompleted: this.isCompleted,
    };
  }
}

module.exports = UserReading;
