const fs=require('node:fs');
module.exports=(c)=>{
c.on('eleventy.before',()=>{fs.appendFileSync('runs','r');});const o={v:1};c.addGlobalData('o',o);c.addGlobalData('made',()=>{o.v=5;return 'm'});
return {dir:{input:'src'}};};
