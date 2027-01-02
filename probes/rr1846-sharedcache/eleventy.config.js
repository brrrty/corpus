const fs=require('node:fs');
module.exports=(c)=>{
c.on('eleventy.before',()=>{fs.appendFileSync('runs','r');});const o={v:1,l:[1,2]};c.addGlobalData('o',o);c.addGlobalData('made',()=>({o,l:o.l}));c.addFilter('up',s=>String(s).toUpperCase());
return {dir:{input:'src'}};};
