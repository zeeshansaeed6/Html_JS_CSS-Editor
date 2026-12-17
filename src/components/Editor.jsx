import { useMemo, useState } from 'react';
import CodeMirror, { EditorView } from '@uiw/react-codemirror';
import { html } from '@codemirror/lang-html';
import { css } from '@codemirror/lang-css';
import { javascript } from '@codemirror/lang-javascript';
import { oneDark } from '@codemirror/theme-one-dark';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHtml5, faCss3Alt, faJs } from '@fortawesome/free-brands-svg-icons';
import {
  faCheck,
  faChevronDown,
  faChevronUp,
  faCopy,
  faTrashCan,
} from '@fortawesome/free-solid-svg-icons';

const LANGUAGE_META = {
  html: {
    label: 'HTML',
    icon: faHtml5,
    iconClass: 'lang-icon--html',
    extension: () => html({ autoCloseTags: true }),
  },
  css: {
    label: 'CSS',
    icon: faCss3Alt,
    iconClass: 'lang-icon--css',
    extension: () => css(),
  },
  js: {
    label: 'JS',
    icon: faJs,
    iconClass: 'lang-icon--js',
    extension: () => javascript({ jsx: false }),
  },
};

/**
 * Controlled CodeMirror editor component for HTML, CSS, or JavaScript.
 */
export function Editor({ language, displayName, value, onChange, collapsed, onToggleCollapse }) {
  const [copied, setCopied] = useState(false);
  const meta = LANGUAGE_META[language];
  const label = displayName || meta.label;

  const extensions = useMemo(() => [meta.extension(), EditorView.lineWrapping], [meta]);
  const lineCount = useMemo(() => (value ? value.split('\n').length : 1), [value]);

  const handleChange = (nextValue) => {
    onChange(nextValue);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <section
      className={`editor-container ${collapsed ? 'collapsed is-collapsed' : ''}`}
      aria-label={`${label} code editor`}
    >
      <header className="editor-title pane-header">
        <div className="pane-title">
          <FontAwesomeIcon
            icon={meta.icon}
            className={`lang-icon ${meta.iconClass}`}
            aria-hidden="true"
          />
          <span>{label}</span>
        </div>

        <div className="pane-meta">
          {!collapsed && <span className="pane-stat">{lineCount} ln</span>}

          <button
            type="button"
            className="pane-action-btn"
            onClick={handleCopy}
            title={`Copy ${label}`}
            aria-label={`Copy ${label} code`}
          >
            <FontAwesomeIcon icon={copied ? faCheck : faCopy} aria-hidden="true" />
          </button>

          <button
            type="button"
            className="pane-action-btn"
            onClick={() => onChange('')}
            title={`Clear ${label}`}
            aria-label={`Clear ${label} code`}
          >
            <FontAwesomeIcon icon={faTrashCan} aria-hidden="true" />
          </button>

          <button
            type="button"
            className="pane-action-btn expand-collapse-btn"
            onClick={onToggleCollapse}
            title={collapsed ? `Expand ${label}` : `Collapse ${label}`}
            aria-label={collapsed ? `Expand ${label} pane` : `Collapse ${label} pane`}
            aria-expanded={!collapsed}
          >
            <FontAwesomeIcon
              icon={collapsed ? faChevronDown : faChevronUp}
              aria-hidden="true"
            />
          </button>
        </div>
      </header>

      <div className="pane-body">
        <div className="cm-wrapper">
          <CodeMirror
            value={value}
            height="100%"
            theme={oneDark}
            extensions={extensions}
            onChange={handleChange}
            basicSetup={{
              lineNumbers: true,
              highlightActiveLineGutter: true,
              foldGutter: true,
              autocompletion: true,
              bracketMatching: true,
              closeBrackets: true,
              indentOnInput: true,
              tabSize: 2,
            }}
          />
        </div>
      </div>
    </section>
  );
}

export default Editor;

