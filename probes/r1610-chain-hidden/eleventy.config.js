const early=[{t:'a'},{t:'b'},{t:'c'}]; let n=0; const box={list:early};
module.exports = (c) => {
c.addTransform('one', function(s){ return s + '<!--1-->'; }); c.addTransform('two', function(s){ n++; return s + n; });
  return { dir: { input: 'src' }, markdownTemplateEngine: 'njk' };
};
