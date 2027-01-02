const fs=require('node:fs');
module.exports=(c)=>{
let n=0; c.on('eleventy.before',()=>{n++;}); c.addGlobalData('made',()=>n); c.addFilter('f',v=>v+':'+n);
return {dir:{input:'src'}};
};
