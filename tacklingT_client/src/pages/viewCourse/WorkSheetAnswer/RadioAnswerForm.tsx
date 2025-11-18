import React, { useEffect } from "react";
import { Questions } from "../../../model/Questions";
import { UserAnswer } from "../../../model/UserAnswer";

interface UserAnswerFormProps {
  question: Questions;
  existingAnswer?: UserAnswer;
  onSave: (answer: UserAnswer) => void;
  onCancel: () => void;
}

const RadioAnswerForm: React.FC<UserAnswerFormProps> = ({ 
  question, 
  existingAnswer, 
  onSave, 
  onCancel 
}) => {
  const [selectedOption, setSelectedOption] = React.useState<number | null>(
    existingAnswer?.selectedOptions?.[0] || null
  );

  useEffect(() => {
    setSelectedOption(existingAnswer?.selectedOptions?.[0] || null)
  }, [existingAnswer?.selectedOptions])

  console.log("existingAnswer", existingAnswer, existingAnswer?.selectedOptions?.[0] || null);


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedOption !== null) {
      onSave({
        ...existingAnswer,
        questionId: question.id,
        selectedOptions: [selectedOption],
        updatedAt: new Date()
      } as unknown as UserAnswer);
    }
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
              type="radio"
              name="answer"
              value={option.id}
              checked={selectedOption === option.id}
              onChange={() => setSelectedOption(option.id!)}
              required={question.isRequired}
              className="mt-1 h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700">{option.optionText}</span>
          </label>
        ))}
      </div>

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

export default RadioAnswerForm;