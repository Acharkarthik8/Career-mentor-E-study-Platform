import React, { useState, useEffect } from "react";
import { QuestionType } from "../../model/enums/QuestionTypes";
import { Questions } from "../../model/Questions";
import { QuestionOption } from "../../model/QuestionOption";
import { Plus, Trash2, GripVertical, X } from "lucide-react";
import { QuestionConfig } from "../../model/QuestionConfig";
import ConfirmDialog from "../../components/dialog/ConfirmDialog";

interface QuestionFormProps {
  chapterId: number;
  question: Questions;
  questionIndex: number;
  onUpdate: (chapterId: number, questionId: number, field: keyof Questions, value: any) => void;
  onDelete: (chapterId: number, questionId: number) => void;
}

export const DynamicQuestionForm: React.FC<QuestionFormProps> = ({
  chapterId,
  question,
  questionIndex,
  onUpdate,
  onDelete
}) => {
  const [formData, setFormData] = useState<Questions>(question);
  const [options, setOptions] = useState<QuestionOption[]>([]);
  const [config, setConfig] = useState<QuestionConfig>(
    question.config || {
      tableColumns: ["Column 1", "Column 2"],
      tableRows: 4,
      placeholder: "",
      maxLength: 1000,
      minLength: 0,
      hasOtherOption: false,
      allowMultiple: false,
    }
  );
  const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false);
  const [removeChapterId, setRemoveChapterId] = useState<number>();

  // Load existing data when question changes
  useEffect(() => {
    intitalPageLoad();
  }, [question.id]);

  const intitalPageLoad = () => {
    setFormData(question);

    // Load config
    if (question.config) {
      setConfig(question.config);
    }

    // Load options from question.questionOptions
    if (question.questionOptions && Array.isArray(question.questionOptions)) {
      setOptions(question.questionOptions);
    } else if (
      (question.questionType === QuestionType.RADIO ||
        question.questionType === QuestionType.CHECKBOX) &&
      (!question.questionOptions || question.questionOptions.length === 0)
    ) {
      // Initialize with one empty option if none exist
      const defaultOption: QuestionOption = {
        id: 0,
        questionId: question.id,
        optionText: "",
        optionValue: "",
        orderNumber: 1,
        isOtherOption: false
      };
      setOptions([defaultOption]);
    }
  }

  // Update a specific field
  const handleFieldUpdate = (field: keyof Questions, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    onUpdate(chapterId, question.id, field, value);
  };

  // Update config and notify parent
  const handleConfigUpdate = (updates: Partial<QuestionConfig>) => {
    const newConfig = { ...config, ...updates };
    setConfig(newConfig);
    handleFieldUpdate('config', newConfig);
  };

  // Handle question type change
  const handleQuestionTypeChange = (newType: QuestionType) => {
    handleFieldUpdate('questionType', newType);

    // Initialize options for radio/checkbox
    if (
      (newType === QuestionType.RADIO || newType === QuestionType.CHECKBOX) &&
      options.length === 0
    ) {
      const defaultOption: QuestionOption = {
        id: Date.now(),
        questionId: question.id,
        optionText: "",
        optionValue: "",
        orderNumber: 1,
        isOtherOption: false
      };
      setOptions([defaultOption]);
      handleFieldUpdate('questionOptions', [defaultOption]);
    }
    switch (newType) {
      case QuestionType.RADIO:
        handleFieldUpdate('questionType', QuestionType.RADIO);
        break;

      case QuestionType.CHECKBOX:
        handleFieldUpdate('questionType', QuestionType.CHECKBOX);
        break;

      case QuestionType.TABLE_INPUT:
        handleFieldUpdate('questionType', QuestionType.TABLE_INPUT);
        break;

      case QuestionType.TEXTAREA:
        handleFieldUpdate("questionType", QuestionType.TEXTAREA);

    }
  };

  // Option handlers - these update the questionOptions field
  const handleAddOption = () => {
    const newOption: QuestionOption = {
      id: Date.now(),
      questionId: question.id,
      optionText: "",
      optionValue: "",
      orderNumber: options.length + 1,
      isOtherOption: false,
    };
    const newOptions = [...options, newOption];
    setOptions(newOptions);
    console.log("option", newOptions);

    handleFieldUpdate('questionOptions', newOptions);

    // Update hasOtherOption in config
    handleConfigUpdate({
      hasOtherOption: newOptions.some(opt => opt.isOtherOption)
    });
  };

  const handleRemoveOption = (index: number) => {
    const newOptions = options
      .filter((_, i) => i !== index)
      .map((opt, i) => ({ ...opt, orderNumber: i + 1 }));
    setOptions(newOptions);
    handleFieldUpdate('questionOptions', newOptions);

    // Update hasOtherOption in config

    handleConfigUpdate({
      hasOtherOption: newOptions.some(opt => opt.isOtherOption)
    });
  };

  const handleOptionChange = (
    index: number,
    field: keyof QuestionOption,
    value: string | boolean
  ) => {
    const newOptions = [...options];
    newOptions[index] = { ...newOptions[index], [field]: value };
    setOptions(newOptions);
    handleFieldUpdate('questionOptions', newOptions);

    // Update hasOtherOption in config if isOtherOption changed
    if (field === 'isOtherOption') {
      handleConfigUpdate({
        hasOtherOption: newOptions.some(opt => opt.isOtherOption)
      });
    }
  };

  // Table config handlers
  const handleAddTableColumn = () => {
    const currentColumns = config.tableColumns || ["Column 1", "Column 2"];
    const newColumns = [...currentColumns, `Column ${currentColumns.length + 1}`];
    handleConfigUpdate({ tableColumns: newColumns });
  };

  const handleRemoveTableColumn = (index: number) => {
    const currentColumns = config.tableColumns || [];
    const newColumns = currentColumns.filter((_, i) => i !== index);
    handleConfigUpdate({ tableColumns: newColumns });
  };

  const handleTableColumnChange = (index: number, value: string) => {
    const currentColumns = config.tableColumns || [];
    const newColumns = [...currentColumns];
    newColumns[index] = value;
    handleConfigUpdate({ tableColumns: newColumns });
  };

  const handleTableRowsChange = (rows: number) => {
    handleConfigUpdate({ tableRows: rows });
  };

  // Textarea config handlers
  const handleTextareaConfigChange = (field: keyof QuestionConfig, value: any) => {
    handleConfigUpdate({ [field]: value });
  };

  // Handle delete
  const handleDeleteQuestion = () => {
    onDelete(chapterId, question.id);
    setIsDialogOpen(false);
    intitalPageLoad()
  };

  // Render fields based on question type
  const renderTypeSpecificFields = () => {
    switch (formData.questionType) {
      case QuestionType.TEXTAREA:
        return (
          <div className="space-y-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <h3 className="text-sm font-semibold text-gray-700">
              Textarea Configuration
            </h3>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Placeholder Text
              </label>
              <input
                type="text"
                value={config.placeholder || ''}
                onChange={(e) =>
                  handleTextareaConfigChange('placeholder', e.target.value)
                }
                placeholder="Enter your answer here..."
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Min Length
                </label>
                <input
                  type="number"
                  value={config.minLength || 0}
                  onChange={(e) =>
                    handleTextareaConfigChange('minLength', parseInt(e.target.value) || 0)
                  }
                  min="0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Max Length
                </label>
                <input
                  type="number"
                  value={config.maxLength || 1000}
                  onChange={(e) =>
                    handleTextareaConfigChange('maxLength', parseInt(e.target.value) || 1000)
                  }
                  min="1"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
          </div>
        );

      case QuestionType.RADIO:
      case QuestionType.CHECKBOX:
        return (
          <div className="space-y-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-gray-700">
                Options Configuration
              </h3>
              <button
                type="button"
                onClick={handleAddOption}
                className="flex items-center gap-2 px-3 py-1.5 text-sm text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-md transition-colors"
              >
                <Plus size={16} />
                Add Option
              </button>
            </div>

            <div className="space-y-3">
              {options.map((option, index) => (
                <div
                  key={option.id || index}
                  className="flex items-start gap-3 p-3 bg-white rounded-lg border border-gray-200"
                >
                  <div className="flex-shrink-0 mt-2 cursor-move text-gray-400">
                    <GripVertical size={16} />
                  </div>

                  <div className="flex-1 space-y-2">
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        Option Text *
                      </label>
                      <input
                        type="text"
                        value={option.optionText || ''}
                        onChange={(e) =>
                          handleOptionChange(index, "optionText", e.target.value)
                        }
                        placeholder="Enter option text"
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        Option Value (for storage)
                      </label>
                      <input
                        type="text"
                        value={option.optionValue || ''}
                        onChange={(e) =>
                          handleOptionChange(index, "optionValue", e.target.value)
                        }
                        placeholder="Auto-generated if empty"
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>

                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id={`other-${question.id}-${index}`}
                        checked={option.isOtherOption || false}
                        onChange={(e) =>
                          handleOptionChange(index, "isOtherOption", e.target.checked)
                        }
                        className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <label
                        htmlFor={`other-${question.id}-${index}`}
                        className="text-xs text-gray-600"
                      >
                        This is "Other" option with text input
                      </label>
                    </div>
                  </div>

                  {options.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveOption(index)}
                      className="flex-shrink-0 p-2 text-red-600 hover:bg-red-50 rounded-md transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              ))}
            </div>

            {options.length === 0 && (
              <div className="text-center py-8 text-sm text-gray-500">
                No options added yet. Click "Add Option" to get started.
              </div>
            )}

            {/* Allow Multiple checkbox for CHECKBOX type */}
            {formData.questionType === QuestionType.CHECKBOX && (
              <div className="flex items-center pt-3 border-t border-gray-200">
                <input
                  type="checkbox"
                  id={`allow-multiple-${question.id}`}
                  checked={config.allowMultiple || false}
                  onChange={(e) =>
                    handleConfigUpdate({ allowMultiple: e.target.checked })
                  }
                  className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <label
                  htmlFor={`allow-multiple-${question.id}`}
                  className="ml-2 text-sm text-gray-700"
                >
                  Allow multiple selections
                </label>
              </div>
            )}
          </div>
        );

      case QuestionType.TABLE_INPUT:
        const tableColumns = config.tableColumns || ["Column 1", "Column 2"];
        const tableRows = config.tableRows || 4;

        return (
          <div className="space-y-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <h3 className="text-sm font-semibold text-gray-700">
              Table Configuration
            </h3>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Number of Rows
              </label>
              <input
                type="number"
                value={tableRows}
                onChange={(e) =>
                  handleTableRowsChange(parseInt(e.target.value) || 1)
                }
                min="1"
                max="20"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-gray-700">
                  Table Columns
                </label>
                <button
                  type="button"
                  onClick={handleAddTableColumn}
                  className="flex items-center gap-2 px-3 py-1.5 text-sm text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-md transition-colors"
                >
                  <Plus size={16} />
                  Add Column
                </button>
              </div>

              <div className="space-y-2">
                {tableColumns.map((column, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="flex-shrink-0 w-8 text-center text-sm text-gray-500">
                      {index + 1}.
                    </div>
                    <input
                      type="text"
                      value={column}
                      onChange={(e) =>
                        handleTableColumnChange(index, e.target.value)
                      }
                      placeholder={`Column ${index + 1}`}
                      className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                    {tableColumns.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveTableColumn(index)}
                        className="flex-shrink-0 p-2 text-red-600 hover:bg-red-50 rounded-md transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Table Preview */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Preview
              </label>
              <div className="overflow-x-auto bg-white rounded-lg border border-gray-300">
                <table className="w-full text-sm">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="px-3 py-2 text-left text-xs font-medium text-gray-600 border-b">
                        #
                      </th>
                      {tableColumns.map((col, idx) => (
                        <th
                          key={idx}
                          className="px-3 py-2 text-left text-xs font-medium text-gray-600 border-b"
                        >
                          {col || `Column ${idx + 1}`}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {Array.from({ length: Math.min(tableRows, 3) }).map(
                      (_, rowIdx) => (
                        <tr key={rowIdx} className="border-b last:border-b-0">
                          <td className="px-3 py-2 text-xs text-gray-500">
                            {rowIdx + 1}
                          </td>
                          {tableColumns.map((_, colIdx) => (
                            <td key={colIdx} className="px-3 py-2">
                              <div className="h-8 bg-gray-50 rounded"></div>
                            </td>
                          ))}
                        </tr>
                      )
                    )}
                    {tableRows > 3 && (
                      <tr>
                        <td
                          colSpan={tableColumns.length + 1}
                          className="px-3 py-2 text-center text-xs text-gray-500"
                        >
                          ... and {tableRows - 3} more rows
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-6 bg-white p-6 rounded-lg shadow-lg border border-gray-200 relative">
      {/* Delete Button */}
      <button
        type="button"
        onClick={() => { setIsDialogOpen(true), setRemoveChapterId(question.id) }}
        className="absolute top-4 right-4 p-2 text-red-600 hover:bg-red-50 rounded-md transition-colors"
        title="Delete Question"
      >
        <X size={20} />
      </button>

      <div className="border-b border-gray-200 pb-4 pr-10">
        <h2 className="text-xl font-bold text-gray-900">
          Worksheet Question #{questionIndex}
        </h2>
        <p className="text-sm text-gray-600 mt-1">
          Configure your question and its type-specific settings
        </p>
      </div>

      {/* Question Type */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Worksheet Type *
        </label>
        <select
          value={formData.questionType}
          onChange={(e) =>
            handleQuestionTypeChange(e.target.value as QuestionType)
          }
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          <option value={QuestionType.TEXTAREA}>Text Area</option>
          <option value={QuestionType.RADIO}>Single Choice (Radio)</option>
          <option value={QuestionType.CHECKBOX}>
            Multiple Choice (Checkbox)
          </option>
          <option value={QuestionType.TABLE_INPUT}>Table Input</option>
        </select>
      </div>

      {/* Title */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Worksheet Title *
        </label>
        <input
          type="text"
          value={formData.title || ''}
          onChange={(e) => handleFieldUpdate('title', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="e.g., Set aside time for the programme"
        />
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Description/Instructions
        </label>
        <textarea
          value={formData.description || ''}
          onChange={(e) => handleFieldUpdate('description', e.target.value)}
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="Provide instructions or context for this question..."
        />
      </div>

      {/* Order Number */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Display Order
        </label>
        <input
          type="number"
          value={formData.orderNumber}
          onChange={(e) =>
            handleFieldUpdate('orderNumber', parseInt(e.target.value) || 1)
          }
          min="1"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      {/* Required Checkbox */}
      <div className="flex items-center">
        <input
          type="checkbox"
          id={`required-${question.id}`}
          checked={formData.isRequired || false}
          onChange={(e) => handleFieldUpdate('isRequired', e.target.checked)}
          className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
        />
        <label htmlFor={`required-${question.id}`} className="ml-2 text-sm text-gray-700">
          Required field
        </label>
      </div>

      {/* Type-Specific Fields */}
      {renderTypeSpecificFields()}

      <ConfirmDialog
        isOpen={isDialogOpen}
        title="Delete Confirmation"
        message="Are you sure you want to delete this item?"
        onConfirm={handleDeleteQuestion}
        onCancel={() => { setIsDialogOpen(false) }}
      />
    </div>
  );
};