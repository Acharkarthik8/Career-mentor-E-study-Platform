import React, { useEffect } from "react";
import { Questions } from "../../../model/Questions";
import { UserAnswer } from "../../../model/UserAnswer";

interface UserAnswerFormProps {
  question: Questions;
  existingAnswer?: UserAnswer;
  onSave: (answer: UserAnswer) => void;
  onCancel: () => void;
}

const CheckboxAnswerForm: React.FC<UserAnswerFormProps> = ({ 
  question, 
  existingAnswer, 
  onSave, 
  onCancel 
}) => {
  const [selectedOptions, setSelectedOptions] = React.useState<number[]>(
    existingAnswer?.selectedOptions || []
  );
  const [otherText, setOtherText] = React.useState(
    existingAnswer?.answerJson?.other || ''
  );

  useEffect(() => {
    setSelectedOptions(existingAnswer?.selectedOptions || [])
  }, [existingAnswer?.selectedOptions])

  useEffect(() => {
    setOtherText(existingAnswer?.answerJson?.other || '')
  }, [existingAnswer?.answerJson])

  const handleCheckboxChange = (optionId: number) => {
    setSelectedOptions(prev => 
      prev.includes(optionId)
        ? prev.filter(id => id !== optionId)
        : [...prev, optionId]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...existingAnswer,
      questionId: question.id,
      selectedOptions,
      answerJson: otherText ? { other: otherText } : undefined,
      updatedAt: new Date()
    } as unknown as UserAnswer);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-lg border">
      <h3 className="text-lg font-semibold text-gray-900">{question.title}</h3>
      {question.description && (
        <p className="text-sm text-gray-600">{question.description}</p>
      )}
      
      <div className="space-y-3">
        {question.questionOptions?.map((option) => (
          <label key={option.id} className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={selectedOptions.includes(option.id!)}
              onChange={() => handleCheckboxChange(option.id!)}
              className="mt-1 h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700">{option.optionText}</span>
          </label>
        ))}
      </div>

      {question.config?.hasOtherOption && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Other:
          </label>
          <input
            type="text"
            value={otherText}
            onChange={(e) => setOtherText(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      )}

      <div className="flex gap-3">
        <button
          type="submit"
          className="px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700"
        >
          Save
        </button>
        {/* <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
        >
          Cancel
        </button> */}
      </div>
    </form>
  );
};

export default CheckboxAnswerForm;