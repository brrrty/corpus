const early=[{t:'a'},{t:'b'},{t:'c'}]; let n=0; const box={list:early};const o={map(){ n++; early.reverse(); return [1]; }};
module.exports = (c) => {
c.addFilter('early',()=>early); c.addFilter('n',()=>n); c.addFilter('obj',()=>o); c.addFilter('j',(x)=>x.map((y)=>y+1).join());
  return { dir: { input: 'src' }, markdownTemplateEngine: 'njk' };
};
