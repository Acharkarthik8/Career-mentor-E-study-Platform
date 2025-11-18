import { CheckCircle, ChevronRight } from 'lucide-react';
import { Chapter } from '../../model/chapter';
import { checkAndGenerateFullUrl } from '../../utils/fileUtils';
import { useEffect, useMemo, useState } from 'react';
import { QuestionType } from '../../model/enums/QuestionTypes';
import CheckboxAnswerForm from './WorkSheetAnswer/CheckBoxAnswerForm';
import { TextareaAnswerForm } from './WorkSheetAnswer/TextAreaAnswerForm';
import RadioAnswerForm from './WorkSheetAnswer/RadioAnswerForm';
import { TableInputAnswerForm } from './WorkSheetAnswer/TableInputAnswerForm';
import { UserAnswer } from '../../model/UserAnswer';
import { getSaveAnswer, getUserAnswer } from '../../services/QuestionService';

interface ChapterContentProps {
  chapter: Chapter;
  isCompleted: boolean;
  onComplete: () => void;
  onNext?: () => void;
  hasNext: boolean;
}

const ChapterContent: React.FC<ChapterContentProps> = ({ 
  chapter, 
  isCompleted, 
  onComplete,
  onNext,
  hasNext 
}) => {
  const [saveAnswerState, saveAnswer] = getSaveAnswer();
  const [userAnswerState, userAnswerById] = getUserAnswer();
  const [existingAnswer, setExistingAnswer] = useState<UserAnswer>({
    id: Date.now(),
    userId: 0,
    version: 0,
    questionId: Date.now(),
    answerJson: "",
    answerText: "",
    selectedOptions: [],
    createdAt: "",
    updatedAt: ""
  });



  useEffect(() => {
    getUserAnswerById();
  }, [chapter])

  const getUserAnswerById = async () => {
    await userAnswerById(chapter?.id ?? 0)
  }

  useEffect(() => {
    if (userAnswerState?.data?.length > 0) {
      setExistingAnswer(userAnswerState?.data[0])
    }
  }, [userAnswerState])

  // Function to prepend baseUrl to all <img> src attributes
  const getUpdatedContent = (html: string) => {
    // if (!baseUrl) return html;
    const div = document.createElement("div");
    div.innerHTML = html;

    div.querySelectorAll("img").forEach((img) => {
      const src = img.getAttribute("src");
      if (src && !src.startsWith("http") && !src.startsWith("data:")) {
        img.setAttribute("src", checkAndGenerateFullUrl(src));
      }

      // Set fixed size
      img.style.width = "700px";   // fixed width
      img.style.height = "auto";   // maintain aspect ratio
      img.style.objectFit = "cover"; // optional: crop if needed
      img.style.maxWidth = "100%"; // responsive for small containers
      // img.style.alignItems = "center"
    });

    return div.innerHTML;
  };

  const handleQuestionSave = async (answer: UserAnswer) => {
    console.log("Question save", answer);
    await saveAnswer(answer);
  }

  const handleQuestionCancel = () => {
    console.log("Question cancel");
  }

  // Memoize to avoid recalculating on every render
  const updatedContent = useMemo(() => getUpdatedContent(chapter.content), [chapter.content]);
  return (
    <div className="bg-white rounded-lg shadow-md p-6 md:p-8">
      {/* Chapter Header */}
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          {chapter.name}
        </h2>
        {isCompleted && (
          <div className="flex items-center text-green-600 text-sm">
            <CheckCircle size={16} className="mr-1" />
            <span>Completed</span>
          </div>
        )}
      </div>

      {/* Chapter Content */}
      <div 
        className="prose max-w-none mb-8"
        dangerouslySetInnerHTML={{ __html: updatedContent }}
      />

      {/* Video contents */}
      {chapter.chapterVideoUrl && (
        <div className="my-3 pt-4">
          <div className="w-full flex justify-center my-3">
            <video
              src={checkAndGenerateFullUrl(chapter.chapterVideoUrl)}
              controls
              controlsList="nodownload" 
              className="w-[400px] h-[225px] rounded-lg shadow-md" // fixed size 16:9
            />
          </div>
        </div>
      )}

      {/* Questions Section */}
      {chapter.questions.length > 0 && (
        <div className="mt-8 p-6 bg-blue-50 rounded-lg border border-blue-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">

          </h3>
          <div className="space-y-4">
            {chapter.questions.map((question, idx) => {
              switch (question.questionType) {
                case QuestionType.CHECKBOX:
                  return (
                    <CheckboxAnswerForm
                      key={idx}
                      question={question}
                      existingAnswer={existingAnswer}
                      onSave={handleQuestionSave}
                      onCancel={handleQuestionCancel}
                    />
                  );

                case QuestionType.RADIO:
                  return (
                    <RadioAnswerForm
                      question={question}
                      existingAnswer={existingAnswer}
                      onSave={handleQuestionSave}
                      onCancel={handleQuestionCancel}
                    />
                  );

                case QuestionType.TEXTAREA:
                  return (
                    <TextareaAnswerForm
                      question={question}
                      existingAnswer={existingAnswer}
                      onSave={handleQuestionSave}
                      onCancel={handleQuestionCancel}
                    />
                  );

                case QuestionType.TABLE_INPUT:
                  return (
                    <TableInputAnswerForm
                      question={question}
                      existingAnswer={existingAnswer}
                      onSave={handleQuestionSave}
                      onCancel={handleQuestionCancel}
                    />
                  )

                default:
                  return null;
              }
            })}
          </div>
        </div>
      )}

      {/* Complete Button */}
      <div className="mt-8 flex flex-col sm:flex-row gap-3">
        <button
          onClick={onComplete}
          disabled={isCompleted}
          className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
            isCompleted
              ? 'bg-green-100 text-green-700 cursor-not-allowed'
              : 'bg-blue-600 text-white hover:bg-blue-700 shadow-md hover:shadow-lg'
          }`}
        >
          <CheckCircle size={20} />
          {isCompleted ? 'Chapter Completed' : 'Mark as Complete'}
        </button>
        
        {hasNext && isCompleted && (
          <button
            onClick={onNext}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-all duration-200 shadow-md hover:shadow-lg"
          >
            Next Chapter
            <ChevronRight size={20} />
          </button>
        )}
      </div>
    </div>
  );
};

export default ChapterContent;