/* "nextmd": Monaco's Markdown tokenizer, extended so code is highlighted in the editor even when it is not fenced:
   - /python ... /end  (and every other language of the /lang syntax)
   - bare SQL statements (SELECT, WITH, INSERT INTO, ...) written in UPPERCASE at the start of a line, until the next blank line */
function registerNextMd(monaco) {
  const LANGS = 'python|py|sql|javascript|js|typescript|ts|json|html|css|bash|sh|shell|yaml|yml|java|cpp|csharp|cs|go|rust|rs|ruby|php|xml|kotlin|swift|powershell|r|c';
  const SQL_START = 'SELECT|WITH|INSERT\\s+INTO|DELETE\\s+FROM|CREATE\\s+(?:OR\\s+REPLACE\\s+)?(?:TEMP(?:ORARY)?\\s+)?(?:TABLE|VIEW|INDEX)|ALTER\\s+TABLE|DROP\\s+(?:TABLE|VIEW)|MERGE\\s+INTO|UPDATE\\s+[\\w."]+(?:\\s+SET\\b|\\s*$)|--(?:\\s|$)|\\/\\*';
  const PY_START = '(?:import\\s+\\w|from\\s+[\\w.]+\\s+import\\b|def\\s+\\w+\\s*\\(|class\\s+\\w+.*:\\s*$|@\\w+)';
  const PY_CONT = '(?:\\s|$|#|[)\\]}]|(?:def|class|import|from|if|elif|else|for|while|try|except|finally|with|return|raise|assert|pass|break|continue|print|async|await|lambda|global|del|yield)\\b|@\\w|[\\w.\\[\\]"\']+\\s*(?:[-+*\\/%|&]?=[^=]|\\()|[\\w.]+\\()';

  monaco.languages.register({ id: 'nextmd', aliases: ['Markdown (NextReader)'] });
  monaco.languages.setLanguageConfiguration('nextmd', {
    comments: { blockComment: ['<!--', '-->'] },
    brackets: [['{', '}'], ['[', ']'], ['(', ')']],
    autoClosingPairs: [{ open: '{', close: '}' }, { open: '[', close: ']' }, { open: '(', close: ')' }, { open: '<', close: '>', notIn: ['string'] }],
    surroundingPairs: [{ open: '(', close: ')' }, { open: '[', close: ']' }, { open: '`', close: '`' }],
  });

  monaco.languages.setMonarchTokensProvider('nextmd', {
    defaultToken: '', tokenPostfix: '.md',
    control: /[\\`*_\[\]{}()#+\-\.!]/, noncontrol: /[^\\`*_\[\]{}()#+\-\.!]/, escapes: /\\(?:@control)/,
    empty: ['area', 'base', 'basefont', 'br', 'col', 'frame', 'hr', 'img', 'input', 'isindex', 'link', 'meta', 'param'],
    tokenizer: {
      root: [
        // --- NextReader additions ---
        [new RegExp('^\\s*\\/(' + LANGS + ')\\b'), { token: 'keyword', next: '@slashblock', nextEmbedded: '$1' }],
        [new RegExp('^\\s*(?:' + SQL_START + ')'), { token: '@rematch', next: '@sqlblock', nextEmbedded: 'sql' }],
        [new RegExp('^' + PY_START), { token: '@rematch', next: '@pyblock', nextEmbedded: 'python' }],
        // --- standard Markdown ---
        [/^\s*\|/, '@rematch', '@table_header'],
        [/^(\s{0,3})(#+)((?:[^\\#]|@escapes)+)((?:#+)?)/, ['white', 'keyword', 'keyword', 'keyword']],
        [/^\s*(=+|\-+)\s*$/, 'keyword'],
        [/^\s*((\*[ ]?)+)\s*$/, 'meta.separator'],
        [/^\s*>+/, 'comment'],
        [/^\s*([\*\-+:]|\d+\.)\s/, 'keyword'],
        [/^(\t|[ ]{4})[^ ].*$/, 'string'],
        [/^\s*~~~\s*((?:\w|[\/\-#])+)?\s*$/, { token: 'string', next: '@codeblock' }],
        [/^\s*```\s*((?:\w|[\/\-#])+).*$/, { token: 'string', next: '@codeblockgh', nextEmbedded: '$1' }],
        [/^\s*```\s*$/, { token: 'string', next: '@codeblock' }],
        { include: '@linecontent' },
      ],
      slashblock: [
        [/\/end\b/, { token: 'keyword', next: '@pop', nextEmbedded: '@pop' }],
        [/[^\/]+/, 'variable.source'],
        [/\//, 'variable.source'],
      ],
      sqlblock: [
        [/^\s*$/, { token: '@rematch', next: '@pop', nextEmbedded: '@pop' }],
        [/.+/, 'variable.source'],
      ],
      pyblock: [
        [new RegExp('^(?!' + PY_CONT + ')'), { token: '@rematch', next: '@pop', nextEmbedded: '@pop' }],
        [/.+/, 'variable.source'],
      ],
      table_header: [{ include: '@table_common' }, [/[^\|]+/, 'keyword.table.header']],
      table_body: [{ include: '@table_common' }, { include: '@linecontent' }],
      table_common: [
        [/\s*[\-:]+\s*/, { token: 'keyword', switchTo: 'table_body' }],
        [/^\s*\|/, 'keyword.table.left'],
        [/^\s*[^\|]/, '@rematch', '@pop'],
        [/^\s*$/, '@rematch', '@pop'],
        [/\|/, { cases: { '@eos': 'keyword.table.right', '@default': 'keyword.table.middle' } }],
      ],
      codeblock: [
        [/^\s*~~~\s*$/, { token: 'string', next: '@pop' }],
        [/^\s*```\s*$/, { token: 'string', next: '@pop' }],
        [/.*$/, 'variable.source'],
      ],
      codeblockgh: [
        [/```\s*$/, { token: 'string', next: '@pop', nextEmbedded: '@pop' }],
        [/[^`]+/, 'variable.source'],
      ],
      linecontent: [
        [/&\w+;/, 'string.escape'],
        [/@escapes/, 'escape'],
        [/\b__([^\\_]|@escapes|_(?!_))+__\b/, 'strong'],
        [/\*\*([^\\*]|@escapes|\*(?!\*))+\*\*/, 'strong'],
        [/\b_[^_]+_\b/, 'emphasis'],
        [/\*([^\\*]|@escapes)+\*/, 'emphasis'],
        [/`([^\\`]|@escapes)+`/, 'variable'],
        [/\{+[^}]+\}+/, 'string.target'],
        [/(!?\[)((?:[^\]\\]|@escapes)*)(\]\([^\)]+\))/, ['string.link', '', 'string.link']],
        [/(!?\[)((?:[^\]\\]|@escapes)*)(\])/, 'string.link'],
        { include: 'html' },
      ],
      html: [
        [/<(\w+)\/>/, 'tag'],
        [/<(\w+)(\-|\w)*/, { cases: { '@empty': { token: 'tag', next: '@tag.$1' }, '@default': { token: 'tag', next: '@tag.$1' } } }],
        [/<\/(\w+)(\-|\w)*\s*>/, { token: 'tag' }],
        [/<!--/, 'comment', '@comment'],
      ],
      comment: [
        [/[^<\-]+/, 'comment.content'], [/-->/, 'comment', '@pop'], [/<!--/, 'comment.content.invalid'], [/[<\-]/, 'comment.content'],
      ],
      tag: [
        [/[ \t\r\n]+/, 'white'],
        [/(\w+)(\s*=\s*)("[^"]*"|'[^']*')/, ['attribute.name.html', 'delimiter.html', 'string.html']],
        [/\w+/, 'attribute.name.html'],
        [/\/>/, 'tag', '@pop'],
        [/>/, { token: 'tag', next: '@pop' }],
      ],
    },
  });
}
