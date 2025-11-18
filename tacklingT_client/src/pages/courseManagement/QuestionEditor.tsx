// import { Trash2 } from 'lucide-react';
// import { Question } from '../../model/question';

// interface QuestionEditorProps {
//   question: Question;
//   chapterId: number;
//   onUpdate: (chapterId: number, questionId: number, field: keyof Question, value: any) => void;
//   onDelete: (chapterId: number, questionId: number) => void;
// }

// const QuestionEditor: React.FC<QuestionEditorProps> = ({
//   question,
//   chapterId,
//   onUpdate,
//   onDelete
// }) => {
//   const handleOptionChange = (optIdx: number, value: string) => {
//     const newOptions = [...question.options];
//     newOptions[optIdx] = value;
//     onUpdate(chapterId, question.id, 'options', newOptions);
//   };

//   return (
//     <div className="bg-white p-4 rounded-lg border border-gray-200">
//       <div className="flex justify-between items-start mb-3">
//         <span className="text-sm font-medium text-gray-700">Question</span>
//         <button
//           onClick={() => onDelete(chapterId, question.id)}
//           className="text-red-600 hover:text-red-800"
//         >
//           <Trash2 size={16} />
//         </button>
//       </div>

//       <div className="space-y-3">
//         <select
//           value={question.type}
//           onChange={(e) => onUpdate(chapterId, question.id, 'type', e.target.value as 'single_choice' | 'multiple_choice')}
//           className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
//         >
//           <option value="single_choice">Single Text Answer</option>
//           <option value="multiple_choice">Multiple Choice</option>
//         </select>

//         <textarea
//           value={question.question}
//           onChange={(e) => onUpdate(chapterId, question.id, 'question', e.target.value)}
//           rows={2}
//           className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
//           placeholder="Enter question"
//         />

//         {question.type === 'multiple_choice' && (
//           <div className="space-y-2">
//             {question.options.map((option, optIdx) => (
//               <input
//                 key={optIdx}
//                 type="text"
//                 value={option.toString()}
//                 onChange={(e) => handleOptionChange(optIdx, e.target.value)}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
//                 placeholder={`Option ${optIdx + 1}`}
//               />
//             ))}
//           </div>
//         )}

//         <input
//           type="text"
//           value={question.answer}
//           onChange={(e) => onUpdate(chapterId, question.id, 'answer', e.target.value)}
//           className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
//           placeholder="Correct answer"
//         />
//       </div>
//     </div>
//   );
// };

// export default QuestionEditor;