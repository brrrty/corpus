const fs=require('node:fs');
module.exports=(c)=>{
c.on('eleventy.before',()=>{c.amendLibrary('md',m=>m.set({breaks:true}));}); c.addGlobalData('made',()=>'m');
return {dir:{input:'src'}};
};
