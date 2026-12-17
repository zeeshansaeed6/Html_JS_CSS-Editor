import { useState, useMemo } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBan,
  faChevronDown,
  faChevronUp,
  faRotateRight,
  faTerminal,
} from '@fortawesome/free-solid-svg-icons';

/**
 * Sandboxed live preview iframe paired with a collapsible console drawer.
 */
export function PreviewPane({
  srcDoc,
  iframeRef,
  runVersion,
  autoRun,
  onReload,
  logs,
  onClearLogs,
}) {
  const [consoleOpen, setConsoleOpen] = useState(false);
  const [filter, setFilter] = useState('all');

  const errorCount = useMemo(
    () => logs.filter((entry) => entry.level === 'error').length,
    [logs]
  );

  const filteredLogs = useMemo(() => {
    if (filter === 'all') return logs;
    return logs.filter((entry) => entry.level === filter);
  }, [logs, filter]);

  return (
    <section className="pane bottom-pane preview-region" aria-label="Live preview and console">
      <div className="preview-toolbar">
        <div className="preview-label">
          <span
            className={`live-dot ${autoRun ? '' : 'is-paused'}`}
            aria-hidden="true"
          />
          <span>{autoRun ? 'Live Preview' : 'Manual Preview'}</span>
        </div>

        <button
          type="button"
          className="pane-action-btn"
          onClick={onReload}
          title="Reload preview"
          aria-label="Reload preview"
        >
          <FontAwesomeIcon icon={faRotateRight} aria-hidden="true" />
        </button>
      </div>

      <div className="preview-iframe-wrap">
        <iframe
          key={runVersion}
          ref={iframeRef}
          className="preview-iframe"
          title="output"
          srcDoc={srcDoc}
          sandbox="allow-scripts"
          frameBorder="0"
          width="100%"
          height="100%"
        />
      </div>

      <div className={`console-drawer ${consoleOpen ? 'is-open' : ''}`}>
        <div className="console-header">
          <button
            type="button"
            className="console-toggle-btn"
            onClick={() => setConsoleOpen((open) => !open)}
            aria-expanded={consoleOpen}
          >
            <FontAwesomeIcon icon={faTerminal} aria-hidden="true" />
            <span>Console</span>
            <span
              className={`console-badge ${errorCount > 0 ? 'console-badge--error' : ''
                }`}
            >
              {errorCount > 0 ? `${errorCount} err` : logs.length}
            </span>
            <FontAwesomeIcon
              icon={consoleOpen ? faChevronDown : faChevronUp}
              aria-hidden="true"
            />
          </button>

          {consoleOpen && (
            <div className="console-actions">
              {['all', 'log', 'warn', 'error'].map((level) => (
                <button
                  key={level}
                  type="button"
                  className={`console-filter-btn ${filter === level ? 'is-active' : ''}`}
                  onClick={() => setFilter(level)}
                >
                  {level}
                </button>
              ))}
              <button
                type="button"
                className="pane-action-btn"
                onClick={onClearLogs}
                title="Clear console"
                aria-label="Clear console"
              >
                <FontAwesomeIcon icon={faBan} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        {consoleOpen && (
          <div className="console-logs" role="log" aria-live="polite">
            {filteredLogs.length === 0 ? (
              <div className="console-empty">
                No console output{filter !== 'all' ? ` for "${filter}"` : ''}.
              </div>
            ) : (
              filteredLogs.map((entry) => (
                <div
                  key={entry.id}
                  className={`console-entry console-entry--${entry.level}`}
                >
                  <span className="console-time">{entry.timestamp}</span>
                  <span className="console-msg">{entry.message}</span>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </section>
  );
}

