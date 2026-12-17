# CodeForge — Online HTML, CSS & JS Code Editor

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Firebase%20Hosting-3b82f6?style=for-the-badge&logo=firebase)](https://html-css-js-editor-zeeshan.web.app)
[![React](https://img.shields.io/badge/React-19-61dafb?style=for-the-badge&logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?style=for-the-badge&logo=vite)](https://vite.dev/)

A fast, browser-based **HTML, CSS, and JavaScript** code playground inspired by [CodePen.io](https://codepen.io/), built with **HTML5**, **CSS3**, **React**, and **CodeMirror**.

**Live App:** [https://html-css-js-editor-zeeshan.web.app](https://html-css-js-editor-zeeshan.web.app)  
**GitHub Repository:** [https://github.com/zeeshansaeed6/Html_JS_CSS-Editor](https://github.com/zeeshansaeed6/Html_JS_CSS-Editor)

---

## Key Features

- **3-Pane Controlled CodeMirror Editors**: Syntax highlighting, line numbers, active-line gutter, bracket matching, auto-closing tags/brackets, and line wrapping for HTML, CSS, and JavaScript.
- **Sandboxed Live Preview**: Renders compiled HTML, CSS, and JS inside an isolated `<iframe sandbox="allow-scripts">` with debounced auto-run (`320ms`) and manual `Run` (`Ctrl+Enter` / `Cmd+Enter`).
- **Integrated Console Drawer**: Captures `console.log`, `console.info`, `console.warn`, `console.error`, and uncaught runtime errors from the preview iframe via `postMessage` with level filtering (`all`, `log`, `warn`, `error`).
- **Flexible Workbench Layout**: Switch between `Top Editors`, `Left Editors`, `Right Editors`, and `Full Preview`, drag the resizable splitter handle, or collapse/expand individual editor panes.
- **Starter Presets & Standalone Export**: Load built-in templates (*Interactive Glass Card*, *Canvas Constellation*, *CSS Bauhaus Grid*, *Blank Snippet*), download your work as a standalone `.html` file, reset to a preset, or clear all panes.
- **Automatic Persistence**: Saves your code, snippet title, layout, and preferences in `localStorage` so nothing is lost on page reload.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **UI & State** | React 19, Custom `useLocalStorage` Hook |
| **Build Tool** | Vite 8 |
| **Code Editors** | `@uiw/react-codemirror` (CodeMirror 6, `lang-html`, `lang-css`, `lang-javascript`, `theme-one-dark`) |
| **Icons** | FontAwesome (`@fortawesome/react-fontawesome`) |
| **Styling** | CSS3 Custom Properties (Dark Workbench Theme) |
| **Hosting** | Firebase Hosting |

---

## Project Structure

```text
├── index.html
├── package.json
├── firebase.json
├── .firebaserc
├── .gitignore
├── README.md
└── src
    ├── main.jsx
    ├── index.css
    ├── App.jsx
    ├── components
    │   ├── Editor.jsx          # Controlled CodeMirror pane (copy, clear, expand/collapse)
    │   ├── Header.jsx          # Top bar (title, presets, layout switcher, run, export, clear)
    │   └── PreviewPane.jsx     # Sandboxed output iframe & collapsible console drawer
    ├── data
    │   └── presets.js          # Built-in starter HTML/CSS/JS presets
    ├── hooks
    │   └── useLocalStorage.js  # Persistent localStorage state hook
    └── utils
        └── compileDocument.js  # Compiles HTML/CSS/JS into an HTML5 srcDoc with console bridge
```

---

## Keyboard Shortcuts & Controls

| Action | Shortcut / Control |
| :--- | :--- |
| **Run Preview Immediately** | `Ctrl + Enter` (Windows/Linux) or `Cmd + Enter` (macOS) |
| **Toggle Auto-Run** | Click **Auto** in the top bar |
| **Switch Layout** | Layout buttons (`Top`, `Left`, `Right`, `Full Preview`) |
| **Export HTML** | Click **Export** to download a standalone `.html` file |

---

## Local Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/zeeshansaeed6/Html_JS_CSS-Editor.git
   cd Html_JS_CSS-Editor
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm start
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser.

4. **Build & deploy to Firebase Hosting**
   ```bash
   npm run build
   firebase deploy
   ```
