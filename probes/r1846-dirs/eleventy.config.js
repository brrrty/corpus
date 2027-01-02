const fs=require('node:fs');
module.exports=(c)=>{
c.on('eleventy.before',(a)=>{fs.mkdirSync('.cache',{recursive:true});fs.writeFileSync('.cache/a',JSON.stringify(a)+JSON.stringify(a.directories.input));}); c.addGlobalData('made',()=>fs.readFileSync('.cache/a','utf8'));
return {dir:{input:'src'}};
};
