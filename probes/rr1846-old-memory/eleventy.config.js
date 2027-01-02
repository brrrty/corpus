const fs=require('node:fs');
module.exports=(c)=>{
let x; c.on('eleventy.before',async()=>{x=['a','b'];}); c.addGlobalData('made',()=>x.map(s=>s+'!'));
return {dir:{input:'src'}};
};
