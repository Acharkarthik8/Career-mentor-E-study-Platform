import React from "react";
import "./QuillFileUpload.css"
import { checkAndGenerateFullUrl } from '../../utils/fileUtils'
/**
 * Upload response type
 */
export type UploadResponse = {
  id: number;
  file_type: string;
  file_url: string;
  uploaded_by: number;
  updated_at: string;
  created_at: string;
};

export type UploadHandler = (file: File, type: "image" | "video") => Promise<UploadResponse>;

/**
 * Handles file uploads and inserts media into Quill editor with delete button
 */
export const handleFileUpload = async (
  file: File,
  type: "image" | "video",
  quillRef: React.RefObject<any>,
  uploadFile: UploadHandler,
  mediaListRef: React.MutableRefObject<number[]>
): Promise<void> => {
  if (!file) return;

  try {
    const response = await uploadFile(file, type);
    if (!response?.id) return;

    // Add media ID to ref
    mediaListRef.current.push(response.id);

    const url = checkAndGenerateFullUrl(response.file_url)
    const editor = quillRef.current?.getEditor?.();
    const range = editor?.getSelection?.();
    if (!editor || !range) return;

    const html = `
  <div class="media-wrapper">
    <span class="media-delete">&times;</span>
    ${type === "image"
        ? `<img src="${url}" />`
        : `<video controls src="${url}"></video>`}
  </div>
`;

    editor.clipboard.dangerouslyPasteHTML(range.index, html);

    // Delete media when clicked
    const handleDelete = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.classList.contains("media-delete")) {
        const wrapper = target.parentElement;
        if (wrapper) {
          // Remove media ID from list
          const mediaEl = wrapper.querySelector("img, video") as HTMLImageElement | HTMLVideoElement;
          if (mediaEl) {
            const mediaIdIndex = mediaListRef.current.indexOf(response.id);
            if (mediaIdIndex > -1) mediaListRef.current.splice(mediaIdIndex, 1);
          }
          wrapper.remove();
        }
      }
    };

    editor.root.addEventListener("click", handleDelete);

  } catch (error) {
    console.error("File upload failed:", error);
  }
};

/**
 * Quill modules with toolbar and handlers
 */
export const getQuillModules = (
  quillRef: React.RefObject<any>,
  uploadFile: UploadHandler,
  mediaListRef: React.MutableRefObject<number[]>
) => ({
  toolbar: {
    container: [
      [{ header: [1, 2, 3, false] }],
      ["bold", "italic", "underline", "strike"],
      [{ list: "ordered" }, { list: "bullet" }],
      ["link", "image", "video"],
      ["clean"],
    ],
    handlers: {
      image: () => {
        const input = document.createElement("input");
        input.type = "file";
        input.accept = "image/*";
        input.onchange = () => {
          const file = input.files?.[0];
          if (file) handleFileUpload(file, "image", quillRef, uploadFile, mediaListRef);
        };
        input.click();
      },
      video: () => {
        const input = document.createElement("input");
        input.type = "file";
        input.accept = "video/*";
        input.onchange = () => {
          const file = input.files?.[0];
          if (file) handleFileUpload(file, "video", quillRef, uploadFile, mediaListRef);
        };
        input.click();
      },
    },
  },
});
