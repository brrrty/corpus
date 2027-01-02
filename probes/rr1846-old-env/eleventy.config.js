const fs=require('node:fs');
module.exports=(c)=>{
c.on('eleventy.before',()=>{process.env.FOO='1';}); c.addGlobalData('made',()=>process.env.FOO||'none');
return {dir:{input:'src'}};
};
