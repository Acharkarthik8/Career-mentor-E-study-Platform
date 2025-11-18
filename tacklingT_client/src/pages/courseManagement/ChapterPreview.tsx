import React, { useMemo } from "react";
import { Chapter } from "../../model/chapter";
import { checkAndGenerateFullUrl } from "../../utils/fileUtils";

interface ChapterPreviewProps {
  chapter: Chapter;
  index: number;
}

const ChapterPreview: React.FC<ChapterPreviewProps> = ({ chapter, index }) => {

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
      img.style.width = "300px";   // fixed width
      img.style.height = "auto";   // maintain aspect ratio
      img.style.objectFit = "cover"; // optional: crop if needed
      img.style.maxWidth = "100%"; // responsive for small containers
    });

    return div.innerHTML;
  };

  // Memoize to avoid recalculating on every render
  const updatedContent = useMemo(() => getUpdatedContent(chapter.content), [chapter.content]);

  return (
    <div className="bg-white p-4 rounded-lg border border-gray-200">
      <h5 className="font-medium text-gray-900">
        {index + 1}. {chapter.name}
      </h5>

      {/* Chapter content with updated image URLs */}
      <div
        className="text-sm text-gray-600 mt-2 prose prose-sm max-w-none"
        dangerouslySetInnerHTML={{ __html: updatedContent }}
      />
      {/* Video preview */}
      {chapter.chapterVideoUrl && (
        <div className="my-3 pt-4">
          <div className="w-full flex justify-left my-3">
            <video
              src={checkAndGenerateFullUrl(chapter.chapterVideoUrl)}
              controls
              className="w-[400px] h-[225px] rounded-lg shadow-md" // fixed size 16:9
            />
          </div>

          {/* <video
            src={chapter.chapterVideoUrl}
            controls
            className="w-full rounded-md shadow-md"
          /> */}
        </div>
      )}

      {/* Questions */}
      {chapter.hasQuestions && chapter.questions.length > 0 && (
        <div className="mt-3 text-sm text-blue-600">
          {chapter.questions.length} question(s) available
        </div>
      )}
    </div>
  );
};

export default ChapterPreview;
