const fs=require('node:fs');
module.exports=(c)=>{
let x; c.on('eleventy.before',()=>{x='X';}); c.addGlobalData('eleventyComputed.made',()=>()=>x); c.addGlobalData('q',()=>x);
return {dir:{input:'src'}};
};
