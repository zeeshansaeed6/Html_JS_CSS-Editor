# CodeForge — Online HTML, CSS & JS Code Editor

A browser-based code editor for HTML, CSS, and JavaScript snippets inspired by [CodePen.io](https://codepen.io/), built with **React**, **CodeMirror**, **HTML5**, and **CSS3**.

## Features

- **3-Pane Controlled Code Editors**: Syntax-highlighted HTML, CSS, and JavaScript editors powered by `@uiw/react-codemirror` with line numbers, active-line gutter, bracket matching, auto-closing tags, and line wrapping.
- **Live Sandboxed Preview**: Renders compiled HTML, CSS, and JS inside an isolated `<iframe sandbox="allow-scripts">` with debounced auto-run (`320ms`) and manual `Run` (`Ctrl+Enter` / `Cmd+Enter`).
- **Integrated Console Drawer**: Captures `console.log`, `console.info`, `console.warn`, `console.error`, and uncaught runtime errors from the preview iframe with level filtering.
- **Flexible Workbench Layout**: Switch between `Top Editors`, `Left Editors`, `Right Editors`, and `Full Preview`, plus drag the resizable splitter handle and collapse/expand individual panes.
- **Starter Presets & Export**: Load built-in presets (*Interactive Glass Card*, *Canvas Constellation*, *CSS Bauhaus Grid*, *Blank Snippet*), export your work as a standalone `.html` file, reset to a preset, or clear all panes.
- **Persistent State**: Automatically saves your code, snippet title, layout, and preferences in `localStorage` across page reloads.

## Tech Stack

- **React 19** + **Vite**
- **CodeMirror 6** (`@uiw/react-codemirror`, `@codemirror/lang-html`, `@codemirror/lang-css`, `@codemirror/lang-javascript`, `@codemirror/theme-one-dark`)
- **FontAwesome** (`@fortawesome/react-fontawesome`, `@fortawesome/free-solid-svg-icons`, `@fortawesome/free-brands-svg-icons`)
- **CSS3** with custom properties for dark workbench theming

## Project Structure

```text
├── index.html
├── package.json
├── .gitignore
├── README.md
└── src
    ├── main.jsx
    ├── index.css
    ├── App.jsx
    ├── components
    │   ├── Editor.jsx          # Controlled CodeMirror pane with expand/collapse, copy, clear
    │   ├── Header.jsx          # Top bar with title, presets, layout switcher, run, export, clear
    │   └── PreviewPane.jsx     # Sandboxed output iframe and collapsible console drawer
    ├── data
    │   └── presets.js          # Starter HTML/CSS/JS snippet presets
    ├── hooks
    │   └── useLocalStorage.js  # Persistent localStorage state hook
    └── utils
        └── compileDocument.js  # Compiles HTML/CSS/JS into an HTML5 srcDoc with console bridge
```

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npm start
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser.

3. **Build for production**
   ```bash
   npm run build
   ```
   The production-ready static bundle is output to `dist/`.

## Publishing to GitHub & Hosting

### Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit: CodeForge online HTML/CSS/JS editor"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

### Deploy Live (Netlify / Vercel / Firebase)
- **Netlify**: Connect your GitHub repository, set Build command to `npm run build`, and Publish directory to `dist`.
- **Vercel**: Import the GitHub repository (Vite is auto-detected) and click Deploy.
- **Firebase Hosting**: Run `npm run build`, then `firebase init hosting` (public directory: `dist`, single-page app: `Yes`) and `firebase deploy`.
