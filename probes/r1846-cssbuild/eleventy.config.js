const fs=require('node:fs');
module.exports=(c)=>{
c.on('eleventy.before',async()=>{fs.mkdirSync('_site',{recursive:true});fs.writeFileSync('_site/s.css','x');}); c.addGlobalData('y',()=>new Date(0).getFullYear()); 
return {dir:{input:'src'}};
};
