import React, { useEffect } from "react";

const useOutsideClick = (editorRef, selectors, setColorPicker) => {
  useEffect(() => {
    const onMouseDown = (e) => {
      const editor = editorRef.current;

      if (!editor) {
        return;
      }
      if (editor.contains(e.target)) return;

      const interactive = e.target.closest(selectors);

      if (interactive) return;

      setColorPicker(false);
    };
    document.addEventListener("mousedown", onMouseDown);

    return () => {
      document.removeEventListener("mousedown", onMouseDown);
    };
  }, [editorRef, selectors, setColorPicker]);
};

export default useOutsideClick;
