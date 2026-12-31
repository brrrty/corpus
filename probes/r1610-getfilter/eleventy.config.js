const early=[{t:'a'},{t:'b'},{t:'c'}]; let n=0; const box={list:early};
module.exports = (c) => {
c.addFilter('n',()=>n); c.addFilter('inner',()=>{ n++; return 'x'; }); const g=c.getFilter('inner'); c.addFilter('outer',(x)=>x?g():'no');
  return { dir: { input: 'src' }, markdownTemplateEngine: 'njk' };
};
