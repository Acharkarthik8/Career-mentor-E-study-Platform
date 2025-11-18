import React, { useRef, useImperativeHandle, useEffect, useState } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { checkAndGenerateFullUrl } from "../../utils/fileUtils";

interface QuillEditorProps {
  value: string;
  onChange: (value: string) => void;
  isEdit?: boolean;
}

export const QuillEditor = React.forwardRef<ReactQuill, QuillEditorProps>(
  ({ value, onChange, isEdit = false }, ref) => {
    const internalRef = useRef<ReactQuill>(null);
    const [editorValue, setEditorValue] = useState<string>(value);

    useImperativeHandle(ref, () => internalRef.current as ReactQuill);

    // Function to append base URL to image src
    const appendBaseUrlToImages = (html: string): string => {
      if (!isEdit) return html;

      const div = document.createElement("div");
      div.innerHTML = html;

      div.querySelectorAll("img").forEach((img) => {
        const src = img.getAttribute("src");
        if (src && !src.startsWith("http") && !src.startsWith("data:")) {
          img.setAttribute("src", checkAndGenerateFullUrl(src));
        }

        // Optional styles
        img.style.width = "300px";
        img.style.height = "auto";
        img.style.objectFit = "cover";
        img.style.maxWidth = "100%";
      });

      return div.innerHTML;
    };

    // Run only in edit mode to transform image URLs
    useEffect(() => {
      if (!isEdit || !value) return;

      if (value !== editorValue) {
        const updatedHtml = appendBaseUrlToImages(value);
        if (updatedHtml !== editorValue) {
          setEditorValue(updatedHtml);
        }
      }
    }, [value, isEdit]);


    const handleChange = (content: string) => {
      setEditorValue(content);
      onChange(content);
    };

    const modules = {
      toolbar: {
        container: [
          [{ header: [1, 2, 3, false] }],
          ["bold", "italic", "underline", "strike"],
          [{ list: "ordered" }, { list: "bullet" }],
          ["link", "image", "video"],
          ["clean"],
        ],
      },
    };

    return (
      <ReactQuill
        ref={internalRef}
        value={editorValue}
        onChange={handleChange}
        modules={modules}
        theme="snow"
        placeholder="Write course content here..." />
    );
  }
);

QuillEditor.displayName = "QuillEditor";
