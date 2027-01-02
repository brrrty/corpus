const fs=require('node:fs');
module.exports=(c)=>{
let s; c.on('eleventy.before',()=>{s=Date.now();}); c.addGlobalData('made',()=>Date.now()>=s);
return {dir:{input:'src'}};
};
