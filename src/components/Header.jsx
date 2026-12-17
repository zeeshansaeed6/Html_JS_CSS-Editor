import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBolt,
  faCode,
  faColumns,
  faDownload,
  faExpand,
  faPlay,
  faRotateLeft,
  faTableColumns,
  faTrashCan,
} from '@fortawesome/free-solid-svg-icons';

const LAYOUT_OPTIONS = [
  { id: 'top', label: 'Top Editors', icon: faTableColumns },
  { id: 'left', label: 'Left Editors', icon: faColumns },
  { id: 'right', label: 'Right Editors', icon: faColumns },
  { id: 'preview', label: 'Full Preview', icon: faExpand },
];

/**
 * Top workbench toolbar with title, preset loader, layout switcher, run & export controls.
 */
export function Header({
  title,
  onTitleChange,
  presets,
  activePresetId,
  onSelectPreset,
  layout,
  onLayoutChange,
  autoRun,
  onToggleAutoRun,
  onRun,
  onExport,
  onReset,
  onClearAll,
}) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">
            <FontAwesomeIcon icon={faCode} />
          </span>
          <span>CodeForge</span>
        </div>

        <span className="title-divider" aria-hidden="true" />

        <input
          type="text"
          className="pen-title-input"
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
          aria-label="Snippet title"
          placeholder="Untitled Snippet"
        />
      </div>

      <div className="topbar-center">
        <select
          className="preset-select"
          value={activePresetId}
          onChange={(e) => onSelectPreset(e.target.value)}
          aria-label="Load starter preset"
        >
          {presets.map((preset) => (
            <option key={preset.id} value={preset.id}>
              Preset: {preset.name}
            </option>
          ))}
        </select>

        <div className="control-group" role="group" aria-label="Editor layout">
          {LAYOUT_OPTIONS.map((option) => (
            <button
              key={option.id}
              type="button"
              className={`icon-btn ${layout === option.id ? 'is-active' : ''}`}
              onClick={() => onLayoutChange(option.id)}
              title={option.label}
              aria-label={option.label}
              aria-pressed={layout === option.id}
            >
              <FontAwesomeIcon
                icon={option.icon}
                rotation={option.id === 'top' ? 90 : option.id === 'right' ? 180 : undefined}
                aria-hidden="true"
              />
            </button>
          ))}
        </div>
      </div>

      <div className="topbar-right">
        <button
          type="button"
          className={`btn btn-surface ${autoRun ? 'is-active' : ''}`}
          onClick={onToggleAutoRun}
          aria-pressed={autoRun}
          title="Toggle live auto-run"
        >
          <FontAwesomeIcon icon={faBolt} aria-hidden="true" />
          <span className="btn-label-hide-sm">Auto</span>
        </button>

        <button
          type="button"
          className="btn btn-primary"
          onClick={onRun}
          title="Run code (Ctrl+Enter)"
        >
          <FontAwesomeIcon icon={faPlay} aria-hidden="true" />
          <span>Run</span>
        </button>

        <button
          type="button"
          className="btn btn-surface"
          onClick={onExport}
          title="Download standalone HTML file"
        >
          <FontAwesomeIcon icon={faDownload} aria-hidden="true" />
          <span className="btn-label-hide-sm">Export</span>
        </button>

        <button
          type="button"
          className="icon-btn btn-surface"
          onClick={onReset}
          title="Reset to selected preset"
          aria-label="Reset to selected preset"
        >
          <FontAwesomeIcon icon={faRotateLeft} aria-hidden="true" />
        </button>

        <button
          type="button"
          className="icon-btn btn-surface clear-all-btn"
          onClick={onClearAll}
          title="Clear all code and start afresh"
          aria-label="Clear all code and start afresh"
        >
          <FontAwesomeIcon icon={faTrashCan} aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}

