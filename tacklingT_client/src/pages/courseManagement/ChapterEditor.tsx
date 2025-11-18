import { Plus, Trash2 } from 'lucide-react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { Chapter } from '../../model/chapter';
import Button from '../../components/ui/button/Button';
import Label from '../../components/form/Label';
import React, { useState } from 'react';
import { QuillEditor } from '../../modules/Quill/QuillEditot';
import VideoUpload from '../../components/video/VideoUpload';
import { checkAndGenerateFullUrl } from '../../utils/fileUtils';
import { DynamicQuestionForm } from '../QuestionPages/ManageQuestion';
import { Questions } from '../../model/Questions';
import { QuestionOption } from '../../model/QuestionOption';

interface ChapterEditorProps {
  chapter: Chapter;
  index: number;
  onUpdate: (chapterId: number, field: keyof Chapter, value: any) => void;
  onDelete: (chapterId: number) => void;
  onAddQuestion: (chapterId: number) => void;
  onUpdateQuestion: (chapterId: number, questionId: number, field: keyof Questions, value: any) => void;
  onDeleteQuestion: (chapterId: number, questionId: number) => void;
  // onDeleteVideo: (ChapterId: number) => void;
}

const ChapterEditor: React.FC<ChapterEditorProps> = ({ 
  chapter, 
  index, 
  onUpdate, 
  onDelete, 
  onAddQuestion, 
  onUpdateQuestion, 
  onDeleteQuestion,
  // onDeleteVideo
}) => {

  // const quillRef = useRef<ReactQuill | null>(null);
  // const [fileUploadState, uploadMedia] = getUploadFile()
  // const mediaListRef = useRef<any[]>([]);

  // const uploadFile: UploadHandler = async (file) => {
  //   const response = await uploadMedia(file);
  //   // setMediaIds(fileUploadState.data?.id!)
  //   return response;
  // };

  // const modules = useMemo(() => getQuillModules(quillRef, uploadFile, mediaListRef), [quillRef]);

  const quillRef = React.useRef<ReactQuill>(null);
  const [content, setContent] = React.useState("");

  const [selectedVideo, setSelectedVideo] = useState<File | null>(null);
  const [currentOptions, setCurrentOptions] = useState<QuestionOption[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState<Questions>();

  const handleQuestionChange = (question: Questions, options: QuestionOption[]) => {
    // Automatically receive updated data
    setCurrentQuestion(question);
    setCurrentOptions(options);

    // Optionally save to backend immediately or debounce
    console.log("Question updated:", question);
    console.log("Options updated:", options);

  // You can implement debounced save here
  // debouncedSave(question, options);
  };


  return (
    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
      <div className="flex justify-between items-start mb-4">
        <h4 className="font-medium text-gray-900">Chapter {index + 1}</h4>
        <Button
          onClick={() => onDelete(chapter.id)}
          className="text-red-600 hover:text-red-800"
        >
          <Trash2 size={18} />
        </Button>
      </div>

      <div className="space-y-4">
        <input
          type="text"
          value={chapter.name}
          onChange={(e) => onUpdate(chapter.id, 'name', e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Chapter name"
        />

        <div>
          <Label className="block text-sm font-medium text-gray-700 mb-2">
            Content
          </Label>
          <QuillEditor
            ref={quillRef}
            value={chapter.content}
            onChange={(content) => onUpdate(chapter.id, 'content', content)}
            isEdit={true}
          />
          {/* <ReactQuill
            ref={quillRef}
            theme="snow"
            value={chapter.content}
            onChange={(content) => onUpdate(chapter.id, 'content', content)}
            className="bg-white"
            modules={getQuillModulesLocal(quillRef, { maxWidth: "60px", maxHeight: "30px" })}
          /> */}
        </div>

        <div>
          <Label className="text-lg font-semibold mb-3">Upload Video</Label>
          <VideoUpload
            existingVideoUrl={checkAndGenerateFullUrl(chapter.chapterVideoUrl)}
            onVideoSelect={(file) => file ? onUpdate(chapter.id, 'chapterVideFile', file) : ""}
            onVideoDelete={(value) => onUpdate(chapter.id, 'isVideoDeleted', value)}
            index={chapter.id}
          />
          {selectedVideo && (
            <p className="text-sm mt-2 text-gray-500">
              Selected file: <span className="font-medium">{selectedVideo.name}</span>
            </p>
          )}
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id={`questions-${chapter.id}`}
            checked={chapter.hasQuestions}
            onChange={(e) => onUpdate(chapter.id, 'hasQuestions', e.target.checked ? true : false)}
            className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
          />
          <Label htmlFor={`questions-${chapter.id}`} className="text-sm font-medium text-gray-700">
            WhorkSheets required
          </Label>
        </div>

        {chapter.hasQuestions && (
          <div className="space-y-4 pl-6 border-l-2 border-blue-300">
            <Button
              onClick={() => onAddQuestion(chapter.id)}
              className="flex items-center gap-2 bg-blue-100 text-blue-700 px-3 py-2 rounded-lg hover:bg-blue-200 transition-colors text-sm"
            >
              <Plus size={16} />
              Add WorkSheet
            </Button>

            {chapter.questions.map((question, index) => (
              !question.isDeleted && (
              <DynamicQuestionForm
                chapterId={chapter.id}
                question={question}
                  questionIndex={index + 1}
                onUpdate={onUpdateQuestion}
                onDelete={onDeleteQuestion}
            />
              )))}


            {/* {chapter.questions.map((question) => (
              <QuestionEditor
                key={question.id}
                question={question}
                chapterId={chapter.id}
                onUpdate={onUpdateQuestion}
                onDelete={onDeleteQuestion}
              />
            ))} */}
          </div>
        )}
      </div>
    </div>
  );
};

export default ChapterEditor;
