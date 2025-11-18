const Questions = require('./questions')

class Chapter {
  constructor({ id, name, content, hasQuestions, questions = [], mediaIds = [], chapterVideoUrl,
    hasDeleted, isVideoDeleted, chapterVideoId }) {
    this.id = id;
    this.name = name;
    this.content = content;
    this.hasQuestions = hasQuestions;
    this.questions = questions.map(q => new Questions(q));
    this.mediaIds = mediaIds;
    this.chapterVideoUrl = chapterVideoUrl;
    this.hasDeleted = hasDeleted;
    this.isVideoDeleted = isVideoDeleted;
    this.chapterVideoId = chapterVideoId;
  }

  toJSON() {  
    return {
      chapterId: this.id,
      chapterName: this.name,
      content: this.content,
      hasQuestions: this.hasQuestions,
      questions: this.questions.map(q => q.toJSON()),
      mediaIds: this.mediaIds,
      chapterVideoUrl: this.chapterVideoUrl,
      hasDeleted: this.hasDeleted,
      isVideoDeleted: this.isVideoDeleted,
      chapterVideoId: this.chapterVideoId
    };
  }
}

module.exports = Chapter;