import React, { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp, Edit2, Eye, Save, X, Clock, Loader } from 'lucide-react';
import { getUserWorkSheetList } from '../../../services/UserService';
import { Questions } from '../../../model/Questions';
import { UserAnswer } from '../../../model/UserAnswer';
import { QuestionsWithAnswers } from '../../../model/QuestionWithAnswer';
import { getUserId } from '../../../utils/LocalStorageUtil';
import { QuestionType } from '../../../model/enums/QuestionTypes';
import PageBreadcrumb from '../../../components/common/PageBreadCrumb';
import PageMeta from '../../../components/common/PageMeta';
import { getSaveAnswer } from '../../../services/QuestionService';
import Button from '../../../components/ui/button/Button';

const WorksheetAnswersList = () => {
  const [questions, setQuestions] = useState<QuestionsWithAnswers[]>([]);
  const [expandedQuestions, setExpandedQuestions] = useState(new Set());
  const [editingQuestion, setEditingQuestion] = useState<QuestionsWithAnswers | null>(null);
  const [tempAnswer, setTempAnswer] = useState<UserAnswer>();
  const [viewMode, setViewMode] = useState('current'); // 'current' or 'history'
  const [workSheetState, getWorkSheetList] = getUserWorkSheetList();
  const [saveUserAnswerState, saveUserAnswer] = getSaveAnswer();
  const [isSaving, setIsSaving] = useState<boolean>()

  useEffect(() => {
    fetchUserWorkSheet();
  }, [])

  const fetchUserWorkSheet = async () => {
    await getWorkSheetList();
  }

  useEffect(() => {
    if (workSheetState?.data) {
      setQuestions(workSheetState?.data)
    }
  }, [workSheetState?.data]);

  const userId = getUserId();

  // Toggle question expansion
  const toggleExpand = (questionId: any) => {

    const newExpanded = new Set(expandedQuestions);
    if (newExpanded.has(questionId)) {
      newExpanded.delete(questionId);
    } else {
      newExpanded.add(questionId);
    }

    setExpandedQuestions(newExpanded);
  };

  // Get latest user answer for a question
  const getLatestUserAnswer = (question: QuestionsWithAnswers) => {
    if (!question.userAnswers || question.userAnswers.length === 0) return null;

    // Sort by version descending and return latest
    const sortedAnswers = [...question.userAnswers].sort((a, b) => b.version - a.version);
    return sortedAnswers[0] || null;
  };

  // Get all user answers sorted by version
  const getAllUserAnswers = (question: QuestionsWithAnswers) => {
    if (!question.userAnswers || question.userAnswers.length === 0) return [];

    // Sort all versions descending
    return [...question.userAnswers].sort((a, b) => b.version - a.version);
  };

  // Open edit modal
  const openEditModal = (question: QuestionsWithAnswers) => {
    const latestAnswer = getLatestUserAnswer(question);
    // const latestAnswer = question.userAnswers;
    console.log("QuestionOnEdit", latestAnswer,);

    setEditingQuestion(question);

    if (latestAnswer) {
      setTempAnswer({
        ...latestAnswer,
        answerText: latestAnswer.answerText || '',
        selectedOptions: latestAnswer.selectedOptions ? [...latestAnswer.selectedOptions] : [],
        answerJson: latestAnswer.answerJson ? { ...latestAnswer.answerJson } : {}
      });
    } else {
      // setTempAnswer({
      //   ...latestAnswer,
      //   answerText: '',
      //   selectedOptions: [],
      //   answerJson: {}
      // });
      setTempAnswer({
        id: 0,
        userId: 0,
        questionId: 0,
        answerText: '',
        answerJson: {},
        selectedOptions: [],
        version: 0,
        createdAt: '',
        updatedAt: '',
      })
    }
  };

  // Save answer
  const saveAnswer = async () => {
    setIsSaving(true);
    const latestAnswer = getLatestUserAnswer(editingQuestion!);
    const now = new Date().toISOString();

    const newAnswer = {
      id: latestAnswer ? latestAnswer?.id : Date.now(),
      userId: userId,
      questionId: editingQuestion?.questionId,
      answerText: tempAnswer?.answerText || null,
      selectedOptions: tempAnswer?.selectedOptions?.length! > 0 ? tempAnswer?.selectedOptions : null,
      answerJson: Object.keys(tempAnswer?.answerJson).length > 0 ? tempAnswer?.answerJson : null,
      version: latestAnswer ? latestAnswer.version + 1 : 1,
      createdAt: latestAnswer ? latestAnswer.createdAt : now,
      updatedAt: now
    };

    console.log("new Answer", newAnswer);

    const answerId = await saveUserAnswer(newAnswer);
    if (!answerId) { return }

    // setQuestions(questions.map(q => 
    //   q.questionId === editingQuestion.questionId
    //     ? {
    //         ...q,
    //         userAnswers: [...q.userAnswers, newAnswer]
    //       }
    //     : q
    // ));

    setEditingQuestion(null);
    setTempAnswer({
      id: 0,
      userId: 0,
      questionId: 0,
      answerText: '',
      answerJson: {},
      selectedOptions: [],
      version: 0,
      createdAt: '',
      updatedAt: '',
    });
    setIsSaving(false);
    fetchUserWorkSheet();
  };

  // Format date
  const formatDate = (dateString: any) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Render answer preview
  const renderAnswerPreview = (question: QuestionsWithAnswers, answer: UserAnswer) => {
    if (!answer) {
      return <div className="text-gray-400 italic">No answer provided</div>;
    }

    switch (question.questionType) {
      case QuestionType.RADIO:
      case QuestionType.CHECKBOX:
        const selectedOptions = question.questionOptions.filter(opt =>
          answer.selectedOptions?.includes(opt.id)
        );

        return (
          <div className="space-y-2">
            {selectedOptions.map(opt => (
              <div key={opt.id} className="flex items-center gap-2 text-blue-600">
                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                <span>{opt.optionText}</span>
              </div>
            ))}
            {answer.answerText && (
              <div className="mt-2 text-gray-700 italic">
                Additional: {answer.answerText}
              </div>
            )}
          </div>
        );

      case QuestionType.TEXTAREA:
        return <div className="text-gray-700">{answer.answerText}</div>;

      case QuestionType.TABLE_INPUT:
        const tableData = answer.answerJson || {};
        const columns = question?.config?.tableColumns || [];
        const rows = question?.config?.tableRows || 0;

        if (!columns.length) return <div className="text-gray-400 italic">No table structure found</div>;

        return (
          <div className="overflow-x-auto border rounded-lg">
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
                    <td className="border border-gray-300 px-4 py-2 text-sm text-gray-600">{rowIdx + 1}</td>
                    {columns.map((col, colIdx) => (
                      <td key={colIdx} className="border border-gray-300 px-4 py-2 text-sm text-gray-700">
                        {tableData[col]?.[rowIdx] || ''}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      default:
        return <div className="text-gray-400">Unknown answer type</div>;
    }
  };

  // Render edit form in modal
  const renderEditForm = () => {
    if (!editingQuestion || !tempAnswer) return null;

    switch (editingQuestion.questionType) {
      case QuestionType.RADIO:
        const hasOtherOption = editingQuestion.questionOptions.some(opt => opt.isOtherOption);
        const selectedOtherOption = editingQuestion.questionOptions.find(
          opt => opt.isOtherOption && tempAnswer.selectedOptions?.includes(opt?.id)
        );

        return (
          <div className="space-y-3">
            {editingQuestion.questionOptions.map(option => (
              <div key={option.id}>
                <label className="flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                  <input
                    type="radio"
                    name="radio-choice"
                    checked={tempAnswer.selectedOptions?.includes(option.id)}
                    onChange={() => setTempAnswer({
                      ...tempAnswer,
                      selectedOptions: [option.id],
                      answerText: option.isOtherOption ? tempAnswer.answerText : ''
                    })}
                    className="w-4 h-4"
                  />
                  <span>{option.optionText}</span>
                </label>
                {/* {option.isOtherOption && tempAnswer.selectedOptions?.includes(option.id) && (
                  <input
                    type="text"
                    value={tempAnswer.answerText || ''}
                    onChange={(e) => setTempAnswer({ ...tempAnswer, answerText: e.target.value })}
                    placeholder="Please specify..."
                    className="w-full mt-2 ml-7 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                )} */}
              </div>
            ))}
          </div>
        );

      case QuestionType.CHECKBOX:
        return (
          <div className="space-y-3">
            {editingQuestion.questionOptions.map(option => (
              <div key={option.id}>
                <label className="flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={tempAnswer.selectedOptions?.includes(option.id)}
                    onChange={(e) => {
                      const newSelected = e.target.checked
                        ? [...(tempAnswer.selectedOptions || []), option.id] 
                        : tempAnswer.selectedOptions?.filter(val => val !== option.id);

                      setTempAnswer({
                        ...tempAnswer,
                        selectedOptions: newSelected,
                        answerText: option.isOtherOption && !e.target.checked ? '' : tempAnswer.answerText
                      });
                    }}
                    className="w-4 h-4"
                  />
                  <span>{option.optionText}</span>
                </label>
                {/* {option.isOtherOption && tempAnswer.selectedOptions?.includes(option.id) && (
                  <input
                    type="text"
                    value={tempAnswer.answerText || ''}
                    onChange={(e) => setTempAnswer({ ...tempAnswer, answerText: e.target.value })}
                    placeholder="Please specify..."
                    className="w-full mt-2 ml-7 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                )} */}
              </div>
            ))}
          </div>
        );

      case QuestionType.TABLE_INPUT:
        const columns = editingQuestion?.config?.tableColumns || [];
        const rows = editingQuestion?.config?.tableRows || 0;
        const tableData = tempAnswer?.answerJson || {};


        const handleCellChange = (col: string, rowIdx: number, value: string) => {
          const newTableData = { ...tableData };
          if (!newTableData[col]) newTableData[col] = [];
          newTableData[col][rowIdx] = value;

          setTempAnswer({
            ...tempAnswer,
            answerJson: { ...tempAnswer.answerJson, tableData: newTableData }
          });
        };

        return (
          <div className="overflow-x-auto border rounded-lg">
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
                    <td className="border border-gray-300 px-4 py-2 text-sm text-gray-600">{rowIdx + 1}</td>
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
        );


      case QuestionType.TEXTAREA:
        return (
          <textarea
            value={tempAnswer.answerText || ''}
            onChange={(e) => setTempAnswer({ ...tempAnswer, answerText: e.target.value })}
            maxLength={editingQuestion.config?.maxLength}
            rows={6}
            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Enter your answer..."
          />
        );

      default:
        return <div>Unknown question type</div>;
    }
  };

  return (
    <><PageMeta
      title="Tackling Tinnitus"
      description="This is the LMS e-learning website" />
      <PageBreadcrumb pageTitle={"Worksheet Answers"} /><div className="space-y-6"></div>
      <div className="max-w-8xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg">
          {/* <div className="p-6 border-b">
          <h1 className="text-3xl font-bold">Worksheet Answers</h1>
          <p className="text-gray-600 mt-2">View and edit your answers to the worksheet questions</p>
        </div> */}
          {workSheetState.loading &&
            <div className="flex items-center justify-center w-full h-full">
              <Loader />
            </div>
          }

          {!workSheetState.loading && questions.length === 0 && (
            <div className="flex flex-col items-center justify-center h-[60vh]">
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white/90">
                Worksheet Data Not Found
              </h3>
            </div>
          )}

          <div className="p-6">
            <div className="space-y-4">
              {questions.map((question, index) => {
                const isExpanded = expandedQuestions.has(question.questionId);
                const latestAnswer = getLatestUserAnswer(question);
                const allAnswers = getAllUserAnswers(question);
                const hasAnswer = !!latestAnswer;

                return (
                  <div key={question.questionId} className="border rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                    {/* Card Header */}
                    <div
                      className="p-4 bg-gray-50 cursor-pointer"
                      onClick={() => toggleExpand(question.questionId)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded">
                              Q{index + 1}
                            </span>
                            {/* <span className="bg-gray-200 text-gray-700 text-xs px-2 py-1 rounded uppercase">
                            {question.questionType}
                          </span> */}
                            {/* {question.isRequired && (
                            <span className="text-red-500 text-sm font-medium">*Required</span>
                          )} */}
                            {hasAnswer && (
                              <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded">
                                ✓ Answered
                              </span>
                            )}
                            {allAnswers.length > 1 && (
                              <span className="bg-purple-100 text-purple-700 text-xs px-2 py-1 rounded">
                                {allAnswers.length} versions
                              </span>
                            )}
                          </div>
                          <h3 className="font-semibold text-lg text-gray-900">{question.title}</h3>
                          {question.description && (
                            <p className="text-gray-600 text-sm mt-1">{question.description}</p>
                          )}
                        </div>
                        <div className="flex items-center gap-2 ml-4">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              openEditModal(question);
                            }}
                            className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                            title="Edit Answer"
                          >
                            <Edit2 className="w-5 h-5" />
                          </button>
                          <div className="p-2">
                            {isExpanded ? (
                              <ChevronUp className="w-5 h-5 text-gray-500" />
                            ) : (
                              <ChevronDown className="w-5 h-5 text-gray-500" />
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Expanded Preview */}
                    {isExpanded && (
                      <div className="border-t bg-white">
                        {/* Current Answer */}
                        <div className="p-4">
                          <div className="flex items-start gap-3">
                            <Eye className="w-5 h-5 text-gray-400 mt-1" />
                            <div className="flex-1">
                              <h4 className="font-medium text-gray-700 mb-2">Current Answer:</h4>
                              {renderAnswerPreview(question, latestAnswer!)}
                              {latestAnswer && (
                                <div className="mt-3 text-xs text-gray-500">
                                  Last updated: {formatDate(latestAnswer.updatedAt)} • Version {latestAnswer.version}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Answer History */}
                        {allAnswers.length > 1 && (
                          <div className="p-4 bg-gray-50 border-t">
                            <div className="flex items-center gap-2 mb-3">
                              <Clock className="w-4 h-4 text-gray-500" />
                              <h4 className="font-medium text-gray-700 text-sm">Answer History</h4>
                            </div>
                            <div className="space-y-3">
                              {allAnswers.slice(1).map((answer, idx) => (
                                <div key={answer.id} className="pl-6 border-l-2 border-gray-300">
                                  <div className="text-xs text-gray-500 mb-1">
                                    Version {answer.version} • {formatDate(answer.updatedAt)}
                                  </div>
                                  <div className="text-sm">
                                    {renderAnswerPreview(question, answer)}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Edit Modal */}
        {editingQuestion && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b sticky top-0 bg-white z-10">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      {/* <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded uppercase">
                        {editingQuestion.questionType}
                      </span> */}
                      {/* {editingQuestion.isRequired && (
                        <span className="text-red-500 text-sm font-medium">*Required</span>
                      )} */}
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">{editingQuestion.title}</h2>
                    {editingQuestion.description && (
                      <p className="text-gray-600 mt-2">{editingQuestion.description}</p>
                    )}
                  </div>
                  <button
                    onClick={() => {
                      setEditingQuestion(null);
                      setTempAnswer({
                        id: 0,
                        userId: 0,
                        questionId: 0,
                        answerText: '',
                        answerJson: {},
                        selectedOptions: [],
                        version: 0,
                        createdAt: '',
                        updatedAt: '',
                      });
                    }}
                    className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
              </div>

              <div className="p-6">
                {renderEditForm()}
              </div>

              <div className="p-6 border-t bg-gray-50 flex justify-end gap-3 sticky bottom-0">
                <button
                  onClick={() => {
                    setEditingQuestion(null);
                    setTempAnswer({
                      id: 0,
                      userId: 0,
                      questionId: 0,
                      answerText: '',
                      answerJson: {},
                      selectedOptions: [],
                      version: 0,
                      createdAt: '',
                      updatedAt: '',
                    });
                  }}
                  className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  Cancel
                </button>
                <Button
                  onClick={saveAnswer}
                  className="flex items-center gap-2 px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                  isLoading={isSaving}
                  loaderText='Saving'
                >
                  <Save className="w-4 h-4" />
                  Save Answer
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default WorksheetAnswersList;