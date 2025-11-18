import React from "react";

export const getQuillModulesLocal = (
  quillRef: React.RefObject<any>,
  options?: { maxWidth?: string; maxHeight?: string }
) => {
  const maxWidth = options?.maxWidth || "100%";
  const maxHeight = options?.maxHeight || "400px";

  return {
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
            if (!file || !quillRef.current) return;

            const quill = quillRef.current.getEditor();
            const range = quill.getSelection();
            const index = range?.index ?? quill.getLength();

            const blobUrl = URL.createObjectURL(file);

            // Insert image with width/height styling
            quill.insertEmbed(index, "image", blobUrl, "user");
            setTimeout(() => {
              const editor = quill.root;
              const imgs = editor.querySelectorAll(`img[src="${blobUrl}"]`);
              imgs.forEach((img: HTMLImageElement) => {
                (img as HTMLImageElement).style.maxWidth = maxWidth;
                (img as HTMLImageElement).style.maxHeight = maxHeight;
              });
            }, 0);

            quill.setSelection(index + 1, 0, "silent");
          };
          input.click();
        },
        video: () => {
          const input = document.createElement("input");
          input.type = "file";
          input.accept = "video/*";
          input.onchange = () => {
            const file = input.files?.[0];
            if (!file || !quillRef.current) return;

            const quill = quillRef.current.getEditor();
            const range = quill.getSelection();
            const index = range?.index ?? quill.getLength();

            const blobUrl = URL.createObjectURL(file);

            // Insert video with width/height styling
            quill.insertEmbed(index, "video", blobUrl, "user");
            setTimeout(() => {
              const editor = quill.root;
              const videos = editor.querySelectorAll(`video[src="${blobUrl}"]`);
              videos.forEach((video: HTMLVideoElement) => {
                (video as HTMLVideoElement).style.maxWidth = maxWidth;
                (video as HTMLVideoElement).style.maxHeight = maxHeight;
              });
            }, 0);

            quill.setSelection(index + 1, 0, "silent");
          };
          input.click();
        },
      },
    },
  };
};
