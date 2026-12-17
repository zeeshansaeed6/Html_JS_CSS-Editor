/**
 * Escapes closing script tags inside user JS so they cannot break out of the inline script block.
 */
function escapeScriptContent(js) {
  return js.replace(/<\/script>/gi, '<\\/script>');
}

/**
 * Builds a complete HTML5 document for the sandboxed preview iframe,
 * optionally injecting the console/error bridge script.
 */
export function compileDocument({ title = 'CodeForge Snippet', html = '', css = '', js = '', includeBridge = true }) {
  const safeJs = escapeScriptContent(js);

  const bridgeScript = includeBridge
    ? `<script>
(function () {
  function formatArg(arg) {
    if (arg === null) return 'null';
    if (arg === undefined) return 'undefined';
    if (typeof arg === 'string') return arg;
    if (arg instanceof Error) return arg.stack || arg.message;
    try {
      return JSON.stringify(arg, null, 2);
    } catch {
      return String(arg);
    }
  }

  function emit(level, args) {
    try {
      window.parent.postMessage(
        {
          source: 'codeforge-preview',
          level: level,
          message: Array.from(args).map(formatArg).join(' '),
          timestamp: new Date().toLocaleTimeString([], { hour12: false })
        },
        '*'
      );
    } catch {}
  }

  ['log', 'info', 'warn', 'error'].forEach(function (level) {
    var orig = console[level];
    console[level] = function () {
      emit(level, arguments);
      if (orig) orig.apply(console, arguments);
    };
  });

  window.addEventListener('error', function (event) {
    emit('error', [event.message + (event.lineno ? ' (line ' + event.lineno + ')' : '')]);
  });

  window.addEventListener('unhandledrejection', function (event) {
    emit('error', ['Unhandled Promise Rejection:', event.reason]);
  });
})();
</script>`
    : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</title>
  <style>
${css}
  </style>
  ${bridgeScript}
</head>
<body>
${html}
  <script>
try {
${safeJs}
} catch (err) {
  console.error(err);
}
  </script>
</body>
</html>`;
}

