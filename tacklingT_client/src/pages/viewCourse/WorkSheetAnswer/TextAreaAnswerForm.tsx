import React, { useEffect } from "react";
import { UserAnswer } from "../../../model/UserAnswer";
import { Questions } from "../../../model/Questions";

interface UserAnswerFormProps {
  question: Questions;
  existingAnswer?: UserAnswer;
  onSave: (answer: UserAnswer) => void;
  onCancel: () => void;
}

export const TextareaAnswerForm: React.FC<UserAnswerFormProps> = ({ 
  question, 
  existingAnswer, 
  onSave, 
  onCancel 
}) => {
  const [answer, setAnswer] = React.useState(existingAnswer?.answerText || '');

  useEffect(() => {
    setAnswer(existingAnswer?.answerText || '')
  }, [existingAnswer?.answerText])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...existingAnswer,
      questionId: question.id,
      answerText: answer,
      updatedAt: new Date()
    } as unknown as UserAnswer);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-lg border">
      <h3 className="text-lg font-semibold text-gray-900">{question.title}</h3>
      {question.description && (
        <p className="text-sm text-gray-600">{question.description}</p>
      )}
      
      <textarea
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        placeholder={question.config?.placeholder || 'Enter your answer here...'}
        rows={5}
        required={question.isRequired}
        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      />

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