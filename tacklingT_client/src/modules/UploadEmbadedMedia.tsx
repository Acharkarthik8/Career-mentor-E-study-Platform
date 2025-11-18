import { Chapter } from "../model/chapter";

/**
 * Uploads all embedded images/videos for each chapter in a course.
 * Also uploads a course thumbnail (optional).
 * Note: mediaIds are collected ONLY for chapter video files, not for embedded images/videos or thumbnails.
 *
 * @param chapters - Array of chapter objects (each having .content)
 * @param courseId - ID of the course
 * @param uploadFile - Function to upload files
 * @param thumbnailImage - Optional thumbnail image blob
 * @returns Updated chapters, media IDs, and thumbnail URL
 */
export type UploadFileFn = (file: File, filePath: string, courseId: number) => Promise<any>;

export const uploadEmbeddedMediaForChapters = async (
  chapters: Chapter[],
  courseId: number,
  uploadFile: UploadFileFn,
  thumbnailImage?: File,
): Promise<{
  updatedChapters: Chapter[];
  thumbnailUrl: string;
}> => {
  if (!Array.isArray(chapters) || chapters.length === 0) {
    return { updatedChapters: [], thumbnailUrl: "" };
  }

  let thumbnailUrl = "";

  // Process each chapter with proper scoping
  const updatedChapters: Chapter[] = await Promise.all(
    chapters.map(async (chapter) => {
      // Create separate variables for EACH chapter
      const chapterMediaIds: number[] = []; // Only for chapter video files
      let chapterVideoUrl = chapter.chapterVideoUrl || ""; // Keep existing URL if present

      if (!chapter.content) {
        return {
          ...chapter,
          chapterVideoUrl: chapterVideoUrl,
          mediaIds: chapterMediaIds,
        };
      }

      const parser = new DOMParser();
      const doc = parser.parseFromString(chapter.content, "text/html");

      // Upload Images embedded in content (NO media ID collection)
      const images = doc.querySelectorAll("img");
      for (const img of Array.from(images)) {
        if (img.src.startsWith("data:")) {
          const blob = await fetch(img.src).then((r) => r.blob());
          const filePath = `courses/${courseId}/images`;
          const file = new File([blob], `image-${Date.now()}.png`, { type: blob.type });

          try {
            const uploadRes = await uploadFile(file, filePath, courseId);

            if (uploadRes) {
              const { file_url } = uploadRes;
              img.src = file_url;
              // No media ID collection for embedded images
            }
          } catch (error) {
            console.error(`Failed to upload image for chapter ${chapter.id}:`, error);
          }
        }
      }

      // Upload Videos embedded in content (NO media ID collection)
      const videos = doc.querySelectorAll("video, source");
      for (const el of Array.from(videos)) {
        const vid = el as HTMLVideoElement | HTMLSourceElement;
        if (vid.src?.startsWith("data:")) {
          const blob = await fetch(vid.src).then((r) => r.blob());
          const filePath = `courses/${courseId}/videos`;
          const file = new File([blob], `video-${Date.now()}.mp4`, { type: blob.type });

          try {
            const uploadRes = await uploadFile(file, filePath, courseId);

            if (uploadRes) {
              const { file_url } = uploadRes;
              vid.src = file_url;
              // No media ID collection for embedded videos
            }
          } catch (error) {
            console.error(`Failed to upload video for chapter ${chapter.id}:`, error);
          }
        }
      }

      // Upload chapter video file (ONLY THIS collects media ID)
      if (chapter.chapterVideFile) {
        const filePath = `courses/${courseId}/videos`;
        const renamedFile = new File(
          [chapter.chapterVideFile],
          `chapter-${chapter.id}-video-${Date.now()}.mp4`,
          { type: chapter.chapterVideFile.type }
        );

        try {
          const uploadRes = await uploadFile(renamedFile, filePath, courseId);

          if (uploadRes) {
            const { file_url, id } = uploadRes;
            chapterVideoUrl = file_url; // Update THIS chapter's video URL

            // ONLY collect media ID for chapter video file
            if (id) {
              chapterMediaIds.push(id);
              console.log(`Chapter ${chapter.id} video uploaded - URL: ${file_url}, Media ID: ${id}`);
            }
          }
        } catch (error) {
          console.error(`Failed to upload chapter video for chapter ${chapter.id}:`, error);
        }
      }

      // Handle video deletion (if isVideoDeleted flag is set)
      if (chapter.isVideoDeleted) {
        chapterVideoUrl = ""; // Set to empty string (or null if your backend expects null)
        console.log(`Chapter ${chapter.id} video marked for deletion`);
      }

      // Return updated chapter with its own data
      return {
        ...chapter,
        content: doc.body.innerHTML,
        chapterVideoUrl: chapterVideoUrl, // THIS chapter's video URL
        mediaIds: chapterMediaIds,         // THIS chapter's media IDs (only video file)
      };
    })
  );

  // Upload thumbnail (optional) - NO media ID collection
  if (thumbnailImage) {
    const filePath = `courses/${courseId}/images`;
    const renamedFile = new File(
      [thumbnailImage],
      `thumbnail-${Date.now()}.png`,
      { type: thumbnailImage.type }
    );

    try {
      const uploadRes = await uploadFile(renamedFile, filePath, courseId);

      if (uploadRes) {
        const { file_url } = uploadRes;
        thumbnailUrl = file_url;
        // No media ID collection for thumbnail
        console.log('Thumbnail uploaded:', file_url);
      }
    } catch (error) {
      console.error('Failed to upload thumbnail:', error);
    }
  }

  // Log summary
  console.log('Upload Summary:');
  console.log('- Chapters with video files:', updatedChapters.filter(c => c.chapterVideoUrl).length);
  console.log('- Total video media IDs collected:', updatedChapters.reduce((sum, c) => sum + (c.mediaIds?.length || 0), 0));
  console.log('Updated chapters:', updatedChapters.map(c => ({
    id: c.id,
    videoUrl: c.chapterVideoUrl,
    mediaIds: c.mediaIds // Only contains video file IDs
  })));

  return {
    updatedChapters,
    thumbnailUrl,
  };
};