const early=[{t:'a'},{t:'b'},{t:'c'}]; let n=0; const box={list:early};const o={toJSON(){ n++; early.reverse(); return 'J'; }};
module.exports = (c) => {
c.addFilter('early',()=>early); c.addFilter('n',()=>n); c.addFilter('obj',()=>o); c.addFilter('j',(x)=>JSON.stringify(x));
  return { dir: { input: 'src' }, markdownTemplateEngine: 'njk' };
};
