const early=[{t:'a'},{t:'b'},{t:'c'}]; let n=0; const box={list:early};const o={valueOf(){ n++; early.reverse(); return 4; }};
module.exports = (c) => {
c.addFilter('early',()=>early); c.addFilter('n',()=>n); c.addFilter('obj',()=>o); c.addFilter('j',(x)=>x*2);
  return { dir: { input: 'src' }, markdownTemplateEngine: 'njk' };
};
