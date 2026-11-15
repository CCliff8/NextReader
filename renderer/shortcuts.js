/* Short code syntax:  /python ... /end   (block, or a single line)
   Written in the editor, rendered as a highlighted code block (or inline code if used mid-sentence). */
(function () {
  const LANGS = 'python|py|sql|javascript|js|typescript|ts|json|html|css|bash|sh|shell|yaml|yml|java|cpp|csharp|cs|go|rust|rs|ruby|php|xml|kotlin|swift|powershell|markdown|md|c|r';
  const BLOCK = new RegExp('^[ \\t]*\\/(' + LANGS + ')[ \\t]*\\n?([\\s\\S]*?)\\n?[ \\t]*\\/end\\b[ \\t]*$', 'gim');
  const INLINE = new RegExp('\\/(' + LANGS + ')[ \\t]+([^\\n]*?)[ \\t]+\\/end\\b', 'gi');
  const PROTECTED = /(^```[\s\S]*?^```|^~~~[\s\S]*?^~~~|`[^`\n]*`)/gm;
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const ALIAS = { py: 'python', js: 'javascript', ts: 'typescript', sh: 'bash', yml: 'yaml', md: 'markdown', cs: 'csharp', rs: 'rust' };

  /* Unfenced code (same heuristics as the editor, see nextmd.js):
     - SQL: UPPERCASE statement (SELECT, WITH, ...) or a -- / slash-star comment, until the next blank line
     - Python: import / from..import / def / class / decorator, until a non-indented line that does not look like Python */
  const SQL_START = /^\s*(?:SELECT|WITH|INSERT\s+INTO|DELETE\s+FROM|CREATE\s+(?:OR\s+REPLACE\s+)?(?:TEMP(?:ORARY)?\s+)?(?:TABLE|VIEW|INDEX)|ALTER\s+TABLE|DROP\s+(?:TABLE|VIEW)|MERGE\s+INTO|UPDATE\s+[\w."]+(?:\s+SET\b|\s*$)|--(?:\s|$)|\/\*)/;
  const PY_START = /^(?:import\s+\w|from\s+[\w.]+\s+import\b|def\s+\w+\s*\(|class\s+\w+.*:\s*$|@\w+)/;
  const PY_CONT = /^(?:\s|$|#|[)\]}]|(?:def|class|import|from|if|elif|else|for|while|try|except|finally|with|return|raise|assert|pass|break|continue|print|async|await|lambda|global|del|yield)\b|@\w|[\w.\[\]"']+\s*(?:[-+*\/%|&]?=[^=]|\()|[\w.]+\()/;
  function fenceBare(text) {
    const lines = text.split('\n'), out = [];
    let fenced = false;
    for (let i = 0; i < lines.length;) {
      const ln = lines[i];
      if (/^\s*(```|~~~)/.test(ln)) { fenced = !fenced; out.push(ln); i++; continue; }
      if (fenced) { out.push(ln); i++; continue; }
      const sql = SQL_START.test(ln), py = !sql && PY_START.test(ln);
      if (!sql && !py) { out.push(ln); i++; continue; }
      let j = i, inComment = false;
      if (sql) {
        for (; j < lines.length; j++) {
          const l = lines[j];
          if (inComment) { if (l.includes('*/')) inComment = false; continue; }
          if (/^\s*$/.test(l)) break;
          if (/\/\*/.test(l) && !/\*\//.test(l.slice(l.indexOf('/*') + 2))) inComment = true;
        }
      } else {
        for (j = i + 1; j < lines.length && PY_CONT.test(lines[j]); j++);
        while (j > i + 1 && /^\s*$/.test(lines[j - 1])) j--;
      }
      out.push('', '```' + (sql ? 'sql' : 'python'), ...lines.slice(i, j), '```', '');
      i = j;
    }
    return out.join('\n');
  }

  function expandShortcuts(src, hl) {
    return src.split(PROTECTED).map((seg, i) => {
      if (i % 2) return seg; // existing code fence / inline code: leave untouched
      return fenceBare(seg
        .replace(BLOCK, (_, lang, code) => '\n```' + lang.toLowerCase() + '\n' + code.replace(/^\n+|\s+$/g, '') + '\n```\n'))
        .replace(INLINE, (_, lang, code) => {
          const l = ALIAS[lang.toLowerCase()] || lang.toLowerCase();
          const html = hl && hl.getLanguage(l) ? hl.highlight(code, { language: l, ignoreIllegals: true }).value : esc(code);
          return `<code class="hljs">${html}</code>`;
        });
    }).join('');
  }
  if (typeof module !== 'undefined') module.exports = { expandShortcuts };
  else window.expandShortcuts = expandShortcuts;
})();
