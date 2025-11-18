class UserAnswer {
  constructor({
    id,
    userId,
    questionId,
    answerText = null,
    answerJson = null,
    selectedOptions = [],
    version = 1,
    createdAt = new Date(),
    updatedAt = new Date(),
  }) {
    this.id = id;
    this.userId = userId;
    this.questionId = questionId;
    this.answerText = answerText;
    this.answerJson = answerJson;
    this.selectedOptions = selectedOptions;
    this.version = version;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }

  // Update fields
  update(fields = {}) {
    Object.assign(this, fields);
    this.updatedAt = new Date();
  }

  // Convert instance to plain JSON
  toJSON() {
    return {
      id: this.id,
      userId: this.userId,
      questionId: this.questionId,
      answerText: this.answerText,
      answerJson: this.answerJson,
      selectedOptions: this.selectedOptions,
      version: this.version,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }

  // Create instance from database row
  static fromDbRow(row) {
    return new UserAnswer({
      id: row.id,
      userId: row.user_id,
      questionId: row.question_id,
      answerText: row.answer_text,
      answerJson: row.answer_json,
      selectedOptions: row.selected_options || [],
      version: row.version,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    });
  }
}

module.exports = UserAnswer;
