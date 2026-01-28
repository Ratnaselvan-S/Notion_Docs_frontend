import React, { use, useEffect } from "react";

const usePreserveEditorFocus = (editorRef, selectors) => {
  useEffect(() => {
    const onMouseDown = (e) => {
      const editor = editorRef.current;

      if (!editor) return;

      if (editor.contains(e.target)) return;

      const interactive = e.target.closest(selectors);

      if (interactive) return;

      e.preventDefault();

      editor.focus();
    };

    document.addEventListener("mousedown", onMouseDown);

    return () => {
      document.removeEventListener("mousedown", onMouseDown);
    };
  }, []);
};

export default usePreserveEditorFocus;
