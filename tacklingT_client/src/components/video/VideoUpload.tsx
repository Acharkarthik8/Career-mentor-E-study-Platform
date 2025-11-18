import React, { useState, useEffect } from "react";

interface VideoUploadProps {
  onVideoSelect: (file: File | null) => void;
  onVideoDelete?: (value: boolean) => void; // <-- new callback for deleting existing video
  existingVideoUrl?: string | null;
  index: number;
}

const VideoUpload: React.FC<VideoUploadProps> = ({
  onVideoSelect,
  onVideoDelete,
  existingVideoUrl = null,
  index
}) => {

  const [videoPreview, setVideoPreview] = useState<string | null>(existingVideoUrl);
  const [isExistingVideo, setIsExistingVideo] = useState<boolean>(!!existingVideoUrl);

  // When editing — update preview if existingVideoUrl changes
  useEffect(() => {
    if (existingVideoUrl) {
      setVideoPreview(existingVideoUrl);
      setIsExistingVideo(true);
    }
  }, [existingVideoUrl]);

  const handleVideoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const previewUrl = URL.createObjectURL(file);
      setVideoPreview(previewUrl);
      setIsExistingVideo(false); // New file selected, no longer existing video
      onVideoSelect(file);
    } else {
      setVideoPreview(existingVideoUrl || null);
      setIsExistingVideo(!!existingVideoUrl);
      // onVideoSelect(null);
    }
  };

  const removeVideo = () => {
    // If removing an existing video from database
    if (isExistingVideo && onVideoDelete) {
      onVideoDelete(true); // Notify parent to set videoUrl to null in database
    }

    setVideoPreview(null);
    setIsExistingVideo(false);
    onVideoSelect(null);
  };

  return (
    <div className="flex flex-col items-center gap-3 p-4 border-2 border-dashed border-gray-300 rounded-xl bg-gray-50 w-full max-w-md mx-auto">
      <label
        htmlFor={`video-upload-${index}`}
        className="cursor-pointer flex flex-col items-center justify-center w-full h-32 text-gray-600 hover:bg-gray-100 rounded-lg transition-all duration-200"
      >
        <svg
          className="w-10 h-10 mb-2 text-gray-500"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
        </svg>
        <span className="text-sm font-medium">
          {videoPreview ? 'Change video' : 'Click to upload video'}
        </span>
        <input
          id={`video-upload-${index}`}
          type="file"
          accept="video/*"
          className="hidden"
          onChange={handleVideoChange}
        />
      </label>

      {videoPreview && (
        <div className="w-full">
          <video
            src={videoPreview}
            controls
            className="w-full rounded-lg shadow-md"
          />
          <div className="flex items-center justify-between mt-2">
            <span className="text-xs text-gray-500">
              {isExistingVideo ? 'Existing video' : 'New video selected'}
            </span>
            <button
              onClick={removeVideo}
              className="px-3 py-1 text-sm text-white bg-red-500 hover:bg-red-600 rounded-lg transition-colors"
            >
              Remove Video
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default VideoUpload;