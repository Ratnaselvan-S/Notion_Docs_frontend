# Workspace App – Frontend Workspace (Docs + Whiteboard)

> A **frontend-first workspace application** inspired by **Notion** and **Google Docs**, built incrementally with clear MVP milestones and strong editor architecture.

🔗 **Links (add these):**

- 🌐 Live Demo: `Will be added shortly`

---

## 🚀 Project Overview

This project focuses on **building a reliable, extensible document editor** with native browser behavior, predictable formatting logic, and clean separation of concerns — **without backend, auth, or real-time collaboration**.

The goal is to demonstrate **editor architecture, UX decisions, and frontend engineering maturity**, rather than feature bloat.

---

## 🟢 MVP 1 — Docs Editor Foundation (Completed)

### 🎯 Goal

Build a stable, page-based document editor with correct routing, state management, and smooth typing UX.

### ✨ Features

#### 📄 Document & Routing

- Page-based routing (`/docs/:pageId`)
- Automatic page creation on first input
- Persistent document storage using `localStorage`

#### 📝 Title Handling

- Editable document title
- Default fallback: **UNTITLED**
- Title updates only on **blur** (avoids noisy re-renders)
- `Enter` key disabled in title
- Title length restriction

#### 📚 Sidebar Navigation

- List of all pages
- Active page highlighting
- Auto-sync with document creation and updates

#### 🎯 Cursor & Focus Management

- Correct cursor placement on load
- Clear separation between **title editor** and **content editor**
- Browser-native typing (no controlled typing loop)

#### ⚙️ Editor Behavior

- Uses `contentEditable` responsibly
- No per-keystroke DOM rewriting
- Minimal DOM manipulation
- Smooth and predictable typing experience

### 🧠 Key Engineering Focus

- URL → state synchronization
- Controlled use of `contentEditable`
- Avoiding unnecessary re-renders
- Clear separation of concerns (routing, sidebar, editor)

---

## 🟢 MVP 1.1 — Formatting Toolbar (In Progress)

### 🎯 Goal

Introduce rich-text formatting **without breaking native typing behavior**.

### ✨ Features (Current / Planned)

- Floating / fixed formatting toolbar
- Formatting via **DOM Range & Selection APIs**
- Selection-based formatting
- Caret-based formatting (applies to newly typed text)

#### 🖋 Supported Actions

- **Bold**
- _Italic_
- Underline
- Font size (Small / Medium / Large)
- Text color
- Clear formatting (selection only)

### 🧠 Design Decisions

- ❌ `execCommand` avoided (deprecated)
- Formatting applied **only on user action**
- Browser handles typing once caret is inside styled context
- No continuous DOM mutation on every keystroke

### 🎯 Focus

- Correct formatting logic > visual polish
- Predictable editor state
- Extensible formatting architecture

---

## 🟡 MVP 2 — Structured Docs & UX Enhancements (Planned)

### 🎯 Goal

Move from plain documents to **block-aware structured editing**.

### 🔮 Planned Scope

- Block-based document structure
- Slash commands (`/text`, `/heading`, etc.)
- Keyboard navigation between blocks
- Block-level focus & selection
- Improved editor UX consistency

> Exact block schema and interactions will be finalized after MVP 1.1 stabilizes.

---

## 🔵 MVP 3 — Multi-Mode Workspace (Planned)

### 🎯 Goal

Expand the workspace beyond documents.

### 🔮 Planned Scope

- Whiteboard mode (same workspace)
- Freehand drawing
- Eraser tool
- Shapes (later)
- Shared navigation between **Docs** and **Whiteboard**
- Persistent frontend-only state per mode
- Mode switching UX

---

---

## 🛠 Tech Stack

- **React**
- **React Router**
- **Tailwind CSS**
- **Browser DOM APIs (Selection, Range, contentEditable)**
- **LocalStorage** for persistence

---

## 📌 Why This Project Matters

This project demonstrates:

- Thoughtful editor architecture
- UX-aware engineering decisions
- Deep understanding of browser behavior
- Ability to build complex UI systems incrementally

It is designed to be **readable, extensible, and interview-ready**.
