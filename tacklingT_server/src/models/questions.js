// const { QuestionType } = require('./enums/QuestionTypes');
const { QuestionConfig } = require('./questionConfig');
const { QuestionOption } = require('./questionOptions');

class Questions {
  constructor({
    id,
    chapterId,
    questionType,
    title,
    description = '',
    orderNumber,
    isRequired = false,
    config = new QuestionConfig(),
    questionOptions = new QuestionOption([]),
    createdAt = new Date().toISOString(),
    updatedAt = new Date().toISOString(),
    isDeleted,
  }) {
    this.id = id;
    this.chapterId = chapterId;
    this.questionType = questionType;
    this.title = title;
    this.description = description;
    this.orderNumber = orderNumber;
    this.isRequired = isRequired;
    this.config = config;
    this.questionOptions = questionOptions;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
    this.isDeleted = isDeleted;
  }

  /**
   * Validate the question data structure.
   * @returns {boolean} Whether the question object is valid.
   */
//   validate() {
//     if (!this.chapterId || !this.title || !this.questionType) return false;

//     const validTypes = Object.values(QuestionType);
//     if (!validTypes.includes(this.questionType)) return false;

//     return this.config instanceof QuestionConfig;
//   }

  /**
   * Update question configuration or metadata.
   */
  update(fields = {}) {
    Object.assign(this, fields);
    this.updatedAt = new Date().toISOString();
  }

  /**
   * Convert instance to plain JSON.
   */
  toJSON() {
    return {
      id: this.id,
      chapterId: this.chapterId,
      questionType: this.questionType,
      title: this.title,
      description: this.description,
      orderNumber: this.orderNumber,
      isRequired: this.isRequired,
      config: this.config,
      questionOptions:this.questionOptions,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
      isDeleted: this.isDeleted
    };
  }
}

module.exports = Questions;
