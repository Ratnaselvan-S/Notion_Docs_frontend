import React from "react";

const createPage = (content = "") => {
  const id = crypto.randomUUID();

  const pages = JSON.parse(localStorage.getItem("pages")) || [];

  const newPage = {
    id,
    title: "untitled",
    createdAt: Date.now(),
  };

  localStorage.setItem("pages", JSON.stringify([...pages, newPage]));

  localStorage.setItem(`doc-${id}`, content);
  window.dispatchEvent(new Event("pagesUpdated"));

  return id;
};

export default createPage;
