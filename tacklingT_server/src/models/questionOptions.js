class QuestionOption {
  constructor({
    id,
    questionId,
    optionText,
    optionValue,
    orderNumber,
    isOtherOption = false,
  }) {
    this.id = id;
    this.questionId = questionId;
    this.optionText = optionText;
    this.optionValue = optionValue;
    this.orderNumber = orderNumber;
    this.isOtherOption = isOtherOption;
  }

  /**
   * Validate the option data.
   * @returns {boolean} True if valid, false otherwise.
   */
  validate() {
    return (
      typeof this.questionId === 'number' &&
      typeof this.optionText === 'string' &&
      typeof this.optionValue === 'string' &&
      typeof this.orderNumber === 'number'
    );
  }

  /**
   * Update option fields.
   */
  update(fields = {}) {
    Object.assign(this, fields);
  }

  /**
   * Convert instance to plain JSON.
   */
  toJSON() {
    return {
      id: this.id,
      questionId: this.questionId,
      optionText: this.optionText,
      optionValue: this.optionValue,
      orderNumber: this.orderNumber,
      isOtherOption: this.isOtherOption,
    };
  }

  /**
   * Create a QuestionOption instance from a database row.
   */
  static fromDbRow(row) {
    return new QuestionOption({
      id: row.id,
      questionId: row.question_id,
      optionText: row.option_text,
      optionValue: row.option_value,
      orderNumber: row.order_number,
      isOtherOption: row.is_other_option,
    });
  }
}

module.exports = QuestionOption;
