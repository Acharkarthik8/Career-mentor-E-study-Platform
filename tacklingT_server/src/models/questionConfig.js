class QuestionConfig {
  constructor({
    // For table_input type
    tableColumns = [],
    tableRows = 0,

    // For textarea type
    placeholder = '',
    maxLength = null,
    minLength = null,

    // For checkbox/radio
    hasOtherOption = false,
    allowMultiple = false,
  } = {}) {
    this.tableColumns = tableColumns;
    this.tableRows = tableRows;
    this.placeholder = placeholder;
    this.maxLength = maxLength;
    this.minLength = minLength;
    this.hasOtherOption = hasOtherOption;
    this.allowMultiple = allowMultiple;
  }

  // Example: validate config based on question type
  validate(type) {
    switch (type) {
      case 'table_input':
        return Array.isArray(this.tableColumns) && this.tableColumns.length > 0;
      case 'textarea':
        return this.maxLength == null || this.maxLength > 0;
      case 'checkbox':
      case 'radio':
        return typeof this.hasOtherOption === 'boolean';
      default:
        return true;
    }
  }
}

module.exports = QuestionConfig;