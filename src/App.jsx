import { useCallback, useEffect, useRef, useState } from 'react';
import { Header } from './components/Header';
import Editor from './components/Editor';
import { PreviewPane } from './components/PreviewPane';
import { PRESETS } from './data/presets';
import { useLocalStorage } from './hooks/useLocalStorage';
import { compileDocument } from './utils/compileDocument';

const DEFAULT_PRESET = PRESETS[0];

export default function App() {
  const [activePresetId, setActivePresetId] = useLocalStorage('presetId', DEFAULT_PRESET.id);
  const [title, setTitle] = useLocalStorage('title', DEFAULT_PRESET.name);
  const [html, setHtml] = useLocalStorage('html', DEFAULT_PRESET.html);
  const [css, setCss] = useLocalStorage('css', DEFAULT_PRESET.css);
  const [js, setJs] = useLocalStorage('js', DEFAULT_PRESET.js);
  const [layout, setLayout] = useLocalStorage('layout', 'top');
  const [autoRun, setAutoRun] = useLocalStorage('autoRun', true);
  const [splitPercent, setSplitPercent] = useLocalStorage('splitPercent', 46);

  const [collapsed, setCollapsed] = useState({ html: false, css: false, js: false });
  const [isDragging, setIsDragging] = useState(false);
  const [logs, setLogs] = useState([]);
  const [runVersion, setRunVersion] = useState(1);
  const [srcDoc, setSrcDoc] = useState(() =>
    compileDocument({
      title: DEFAULT_PRESET.name,
      html: DEFAULT_PRESET.html,
      css: DEFAULT_PRESET.css,
      js: DEFAULT_PRESET.js,
    })
  );

  const workspaceRef = useRef(null);
  const iframeRef = useRef(null);

  const executePreview = useCallback(() => {
    setLogs([]);
    setSrcDoc(compileDocument({ title, html, css, js, includeBridge: true }));
    setRunVersion((v) => v + 1);
  }, [title, html, css, js]);

  // Debounced auto-run when code changes
  useEffect(() => {
    if (!autoRun) return;
    const timer = setTimeout(() => {
      executePreview();
    }, 320);
    return () => clearTimeout(timer);
  }, [autoRun, html, css, js, executePreview]);

  // Ctrl+Enter / Cmd+Enter shortcut to run immediately
  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
        event.preventDefault();
        executePreview();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [executePreview]);

  // Receive console messages from the sandboxed preview iframe
  useEffect(() => {
    const handleMessage = (event) => {
      if (event.source !== iframeRef.current?.contentWindow) return;
      const data = event.data;
      if (!data || data.source !== 'codeforge-preview') return;

      setLogs((prev) => [
        ...prev.slice(-199),
        {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          level: data.level || 'log',
          message: data.message || '',
          timestamp: data.timestamp || '',
        },
      ]);
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  // Resizable splitter drag handling
  const handleSplitterPointerDown = (event) => {
    event.preventDefault();
    setIsDragging(true);

    const handlePointerMove = (moveEvent) => {
      const container = workspaceRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();

      let nextPercent;
      if (layout === 'top') {
        nextPercent = ((moveEvent.clientY - rect.top) / rect.height) * 100;
      } else if (layout === 'left') {
        nextPercent = ((moveEvent.clientX - rect.left) / rect.width) * 100;
      } else if (layout === 'right') {
        nextPercent = ((rect.right - moveEvent.clientX) / rect.width) * 100;
      } else {
        return;
      }

      const clamped = Math.min(80, Math.max(20, Math.round(nextPercent * 10) / 10));
      setSplitPercent(clamped);
    };

    const handlePointerUp = () => {
      setIsDragging(false);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
  };

  const applyPreset = (presetId) => {
    const preset = PRESETS.find((item) => item.id === presetId);
    if (!preset) return;
    setActivePresetId(preset.id);
    setTitle(preset.name);
    setHtml(preset.html);
    setCss(preset.css);
    setJs(preset.js);
    setLogs([]);
    setSrcDoc(
      compileDocument({
        title: preset.name,
        html: preset.html,
        css: preset.css,
        js: preset.js,
      })
    );
    setRunVersion((v) => v + 1);
  };

  const handleExport = () => {
    const fullDoc = compileDocument({
      title,
      html,
      css,
      js,
      includeBridge: false,
    });
    const blob = new Blob([fullDoc], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const slug = (title || 'snippet')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    link.href = url;
    link.download = `${slug || 'snippet'}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const toggleCollapse = (lang) => {
    setCollapsed((prev) => ({ ...prev, [lang]: !prev[lang] }));
  };

  const handleClearAll = () => {
    setHtml('');
    setCss('');
    setJs('');
    setLogs([]);
    setSrcDoc(compileDocument({ title, html: '', css: '', js: '', includeBridge: true }));
    setRunVersion((v) => v + 1);
  };

  const editorsStyle =
    layout === 'top'
      ? { height: `${splitPercent}%` }
      : layout === 'left' || layout === 'right'
        ? { width: `${splitPercent}%` }
        : undefined;

  return (
    <div className={`workbench ${isDragging ? 'is-resizing' : ''}`}>
      <Header
        title={title}
        onTitleChange={setTitle}
        presets={PRESETS}
        activePresetId={activePresetId}
        onSelectPreset={applyPreset}
        layout={layout}
        onLayoutChange={setLayout}
        autoRun={autoRun}
        onToggleAutoRun={() => setAutoRun((prev) => !prev)}
        onRun={executePreview}
        onExport={handleExport}
        onReset={() => applyPreset(activePresetId)}
        onClearAll={handleClearAll}
      />

      <main ref={workspaceRef} className={`workspace workspace--${layout}`}>
        {layout !== 'preview' && (
          <>
            <div className="pane top-pane editors-region" style={editorsStyle}>
              <Editor
                language="html"
                displayName="HTML"
                value={html}
                onChange={setHtml}
                collapsed={collapsed.html}
                onToggleCollapse={() => toggleCollapse('html')}
              />
              <Editor
                language="css"
                displayName="CSS"
                value={css}
                onChange={setCss}
                collapsed={collapsed.css}
                onToggleCollapse={() => toggleCollapse('css')}
              />
              <Editor
                language="js"
                displayName="JS"
                value={js}
                onChange={setJs}
                collapsed={collapsed.js}
                onToggleCollapse={() => toggleCollapse('js')}
              />
            </div>

            <div
              className={`splitter ${isDragging ? 'is-dragging' : ''}`}
              role="separator"
              aria-orientation={layout === 'top' ? 'horizontal' : 'vertical'}
              aria-label="Resize editors and preview"
              onPointerDown={handleSplitterPointerDown}
            />
          </>
        )}

        <PreviewPane
          srcDoc={srcDoc}
          iframeRef={iframeRef}
          runVersion={runVersion}
          autoRun={autoRun}
          onReload={executePreview}
          logs={logs}
          onClearLogs={() => setLogs([])}
        />
      </main>
    </div>
  );
}
