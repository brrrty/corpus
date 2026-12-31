const early=[{t:'a'},{t:'b'},{t:'c'}]; let n=0; const box={list:early};const o={join(){ n++; early.reverse(); return 'JJ'; }};
module.exports = (c) => {
c.addFilter('early',()=>early); c.addFilter('n',()=>n); c.addFilter('obj',()=>o); c.addFilter('j',(x)=>x.join('-'));
  return { dir: { input: 'src' }, markdownTemplateEngine: 'njk' };
};
