const seen = [];
module.exports = (c) => {
  const say = (at) => seen.push(`${at}: ${typeof c.markdownHighlighter} ${c.markdownHighlighter === null}`);
  say('start');
  c.addPlugin((c) => { c.addMarkdownHighlighter((str, lang) => `<pre class="one-${lang}">${str.trim()}</pre>`); });
  say('after addPlugin');
  c.addPlugin((c) => {
    const before = c.markdownHighlighter;
    say('second plugin');
    c.addMarkdownHighlighter((str, lang) => (lang === 'mermaid' ? `<pre class="mermaid">${str.trim()}</pre>` : before ? before(str, lang) : `<pre class="none">${str}</pre>`));
  });
  c.addFilter('seen', () => seen.join(' | '));
  return { dir: { input: 'src' }, markdownTemplateEngine: 'njk' };
};
