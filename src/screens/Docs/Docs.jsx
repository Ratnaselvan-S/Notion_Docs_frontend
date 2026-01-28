import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import createPage from "../../util/createPage";
import usePreserveEditorFocus from "../../util/customHooks/usePreserveEditorFocus";
import ToolBar from "../../components/toolBar/toolBar";
import { docsSelector } from "../../util/constants/selectors";
import { BOLD } from "../../util/constants/appConstant";

const Docs = () => {
  const { pageId } = useParams();
  const editorRef = useRef();
  const navigate = useNavigate();
  const [activePageId, setActivePageId] = useState();
  const titleref = useRef();

  usePreserveEditorFocus(editorRef, docsSelector);
  const placeCursorEnd = (el) => {
    // Range = “WHERE the cursor should be”
    // Selection = “WHAT the browser is currently showing as selected / cursor”
    if (!el) {
      return;
    }
    const range = document.createRange();
    const sel = window.getSelection();
    range.selectNodeContents(el);
    range.collapse(false);
    sel.removeAllRanges();
    sel.addRange(range);
  };
  useEffect(() => {
    if (!pageId) {
      // added this logic for ,when we click the new page button
      setActivePageId(null);

      if (editorRef.current) {
        editorRef.current.innerHTML = "";
      }

      if (titleref.current) {
        titleref.current.innerHTML = "";
      }
      return;
    }
    if (pageId && pageId !== activePageId) {
      setActivePageId(pageId);
    }
  }, [pageId]);

  useEffect(() => {
    if (!activePageId) {
      // this logic is for when we move to new page a default cursor already pointed to the page editorref
      placeCursorEnd(editorRef.current);
      editorRef.current.innerHTML = "";
      return;
    }
    const saved = localStorage.getItem(`doc-${activePageId}`) || "";
    const pages = JSON.parse(localStorage.getItem("pages")) || [];
    const page = pages.find((p) => p.id === activePageId);

    titleref.current.innerHTML = page?.title || "untitled";
    editorRef.current.innerHTML = saved;
    editorRef.current.focus();
    placeCursorEnd(editorRef.current);
  }, [activePageId]);

  const handleInput = (e) => {
    let id = activePageId;

    if (!id) {
      id = createPage(e.currentTarget.innerHTML);
      setActivePageId(id);
      navigate(`/docs/${id}`, { replace: true });
    }

    localStorage.setItem(`doc-${id}`, e.currentTarget.innerHTML);
  };

  const handleTitleInput = (e) => {
    let text = e.currentTarget.innerText;

    if (text.length > 15) {
      text = text.slice(0, 15);
      e.currentTarget.innerText = text;
      placeCursorEnd(e.currentTarget);
    }
  };

  const updateTitleInput = (newTitle) => {
    const pages = JSON.parse(localStorage.getItem("pages")) || [];
    const updatedTitle = pages.map((p) =>
      p?.id === activePageId ? { ...p, title: newTitle } : p,
    );

    localStorage.setItem("pages", JSON.stringify(updatedTitle));
    window.dispatchEvent(new Event("pagesUpdated"));
  };

  const handleTitleBlur = (e) => {
    let text = e.currentTarget.innerText.trim();

    if (!text) {
      text = "untitled";
      e.currentTarget.innerHTML = text;
    }

    updateTitleInput(text);
  };
  const handleTitleFocus = (e) => {
    if (e.currentTarget.innerHTML === "untitled") {
      e.currentTarget.innerHTML = "";
    }
  };

  const handleTitleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      e.currentTarget.blur();
      placeCursorEnd(editorRef.current);
    }
  };

  const applyFormat = (operation) => {
    const selection = window.getSelection();
  };

  return (
    <>
      <ToolBar />
      <div className="w-[90%] mt-4 mx-auto">
        {activePageId && (
          <h1
            contentEditable
            suppressContentEditableWarning
            className="text-3xl font-bold mb-4 outline-none"
            ref={titleref}
            onInput={handleTitleInput}
            onBlur={handleTitleBlur}
            onFocus={handleTitleFocus}
            onKeyDown={handleTitleKeyDown}
          />
        )}
        <div
          contentEditable
          className="outline-none editor text-base leading-7"
          suppressContentEditableWarning
          ref={editorRef}
          onInput={handleInput}
          data-placeholder="Start typing..."
        />
      </div>
    </>
  );
};

export default Docs;
