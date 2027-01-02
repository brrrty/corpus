const fs=require('node:fs');
module.exports=(c)=>{
let x=''; c.on('eleventy.before',()=>{x+='b';}); c.addGlobalData('made',()=>(x+='d')); c.on('eleventy.after',()=>{fs.writeFileSync('_site/after.txt',x);});
return {dir:{input:'src'}};
};
