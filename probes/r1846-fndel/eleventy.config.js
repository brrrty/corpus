const fs=require('node:fs');
module.exports=(c)=>{
c.on('eleventy.before',()=>{fs.rmSync('tmp.txt',{force:true});}); fs.writeFileSync('tmp.txt','t'); c.addGlobalData('made',()=>fs.existsSync('tmp.txt'));
return {dir:{input:'src'}};
};
