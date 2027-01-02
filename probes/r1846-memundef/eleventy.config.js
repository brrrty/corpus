const fs=require('node:fs');
module.exports=(c)=>{
let x; c.on('eleventy.before',async()=>{x='set';}); c.addGlobalData('made',()=>({v:x||'unset'})); c.addFilter('f',v=>v.v+x);
return {dir:{input:'src'}};
};
