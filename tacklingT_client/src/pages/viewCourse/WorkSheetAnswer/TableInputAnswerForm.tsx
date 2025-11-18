import React, { useDebugValue, useEffect } from "react";
import { QuestionOption } from "../../../model/QuestionOption";
import { Questions } from "../../../model/Questions";
import { UserAnswer } from "../../../model/UserAnswer";

interface UserAnswerFormProps {
  question: Questions;
  options?: QuestionOption[];
  existingAnswer?: UserAnswer;
  onSave: (answer: UserAnswer) => void;
  onCancel: () => void;
}

interface TableInputData {
  [key: string]: string[];
}

export const TableInputAnswerForm: React.FC<UserAnswerFormProps> = ({ 
  question, 
  existingAnswer, 
  onSave, 
  onCancel 
}) => {
  const columns = question.config?.tableColumns || [];
  const rows = question.config?.tableRows || 4;

  const [tableData, setTableData] = React.useState<TableInputData>(() => {
    if (existingAnswer?.answerJson) {
      return existingAnswer.answerJson;
    }
    const initial: TableInputData = {};
    columns.forEach(col => {
      initial[col] = Array(rows).fill('');
    });
    return initial;
  });

  useEffect(() => {
    const initial: TableInputData = {};
    columns.forEach(col => {
      initial[col] = Array(rows).fill('');
    });
    if (existingAnswer?.answerJson) {
      setTableData(existingAnswer.answerJson)
    } else {
      setTableData(initial)
    }

  }, [existingAnswer?.answerJson])

  const handleCellChange = (column: string, rowIndex: number, value: string) => {
    setTableData(prev => ({
      ...prev,
      [column]: prev[column].map((cell, idx) => idx === rowIndex ? value : cell)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...existingAnswer,
      questionId: question.id,
      answerJson: tableData,
      updatedAt: new Date()
    } as unknown as UserAnswer);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-lg border">
      <h3 className="text-lg font-semibold text-gray-900">{question.title}</h3>
      {question.description && (
        <p className="text-sm text-gray-600">{question.description}</p>
      )}
      
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-50">
              <th className="border border-gray-300 px-4 py-2 text-left text-sm font-semibold text-gray-700">#</th>
              {columns.map((col, idx) => (
                <th key={idx} className="border border-gray-300 px-4 py-2 text-left text-sm font-semibold text-gray-700">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: rows }).map((_, rowIdx) => (
              <tr key={rowIdx}>
                <td className="border border-gray-300 px-4 py-2 text-sm text-gray-600">
                  {rowIdx + 1}
                </td>
                {columns.map((col, colIdx) => (
                  <td key={colIdx} className="border border-gray-300 p-1">
                    <textarea
                      value={tableData[col]?.[rowIdx] || ''}
                      onChange={(e) => handleCellChange(col, rowIdx, e.target.value)}
                      rows={2}
                      className="w-full px-2 py-1 text-sm border-0 focus:ring-2 focus:ring-blue-500 rounded"
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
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
