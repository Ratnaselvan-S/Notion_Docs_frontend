import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import createPage from "../../util/createPage";
import usePreserveEditorFocus from "../../util/customHooks/usePreserveEditorFocus";
import ToolBar from "../../components/toolBar/toolBar";
import { docsSelector } from "../../util/constants/selectors";
import { BOLD, FORMAT_STYLES } from "../../util/constants/appConstant";

const Docs = () => {
  const { pageId } = useParams();
  const editorRef = useRef();
  const navigate = useNavigate();
  const [activePageId, setActivePageId] = useState();
  const titleref = useRef();

  usePreserveEditorFocus(editorRef, docsSelector);
  // to place the cursor at the end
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

  // to walk throught the node to get all the corresponding text node

  const getTextNodeInRange = (range) => {
    const textNodes = [];

    // “Check whether the node type of the selected text is a text node.
    // If yes, return its parent node.
    // If not, return the element itself (like the root div or span).
    const root =
      range.commonAncestorContainer.nodeType === Node.TEXT_NODE
        ? range.commonAncestorContainer.parentNode
        : range.commonAncestorContainer;

    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const nodeRange = document.createRange(); //This creates an empty Range object.
        nodeRange.selectNodeContents(node); //“Make this range cover everything inside this node”

        return range.intersectsNode(node)
          ? NodeFilter.FILTER_ACCEPT
          : NodeFilter.FILTER_REJECT;
      },
    });

    let currentNode;

    while ((currentNode = walker.nextNode())) {
      textNodes.push(currentNode);
    }

    return textNodes;
  };

  const hasSameStyle = (el, styles) => {
    return Object.entries(styles).every(([key, value]) => {
      return el.styles[key] === value;
    });
  };

  const wrapTextNode = (textNode, styles) => {
    const parent = textNode.parentElement;

    if (parent && parent.tagName === "SPAN" && hasSameStyle(parent, styles)) {
      return;
    }
    const span = document.createElement("span");
    Object.assign(span.style, styles);

    parent.replaceChild(span, textNode);
    span.appendChild(textNode);
  };

  const unWrapTextNode = (textNode) => {
    const parent = textNode.parentElement;

    if (!parent || parent.tagName !== "SPAN") return;

    parent.replaceWith(...parent.childNodes);
  };

  const isFormatActiveForNode = (textNodes, format) => {
    const { prop, values } = FORMAT_STYLES[format];
    let el = textNodes.parentElement;

    while (el) {
      const computed = getComputedStyle(el);
      const value = computed[prop];
      console.log("CHECKING:", {
        node: textNodes.nodeValue,
        tag: el.tagName,
        prop,
        value,
      });

      if (values?.includes(value)) return true;

      el = el.parentElement;
    }
    return false;
  };
  const isFormatActive = (TextNodes, format) => {
    if (!TextNodes.length) return false;
    return TextNodes.every((node) => isFormatActiveForNode(node, format));
  };

  // Apply format style
  const applyFormat = (operation) => {
    const selection = window.getSelection();

    if (selection.isCollapsed) return;

    const range = selection.getRangeAt(0);

    const rangeClone = range.cloneRange();

    const TextNodes = getTextNodeInRange(rangeClone);

    const dataFormat = isFormatActive(TextNodes, BOLD);
    console.log(dataFormat);

    const styles = {
      fontSize: "",
      fontWeight: "",
      fontStyle: "",
      color: "",
    };

    switch (operation) {
      case BOLD:
        if (dataFormat) {
          styles.fontWeight = "";

          TextNodes.forEach((textNode) => {
            unWrapTextNode(textNode);
          });
        } else {
          styles.fontWeight = "bold";

          TextNodes.forEach((textNode) => {
            wrapTextNode(textNode, styles);
          });
        }
    }
  };

  return (
    <>
      <ToolBar applyFormat={applyFormat} />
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
