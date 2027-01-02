const fs=require('node:fs');
module.exports=(c)=>{
let x=''; c.on('eleventy.before',()=>{x+='2';}); c.on('beforeBuild',()=>{x+='1';}); c.addGlobalData('made',()=>x);
return {dir:{input:'src'}};
};
