const fs=require('node:fs');
module.exports=(c)=>{
let x; c.on('eleventy.before',async()=>{x=['a','b'];}); c.addGlobalData('made',()=>x.length); c.addFilter('f',v=>v+x.join('-'));
return {dir:{input:'src'}};
};
