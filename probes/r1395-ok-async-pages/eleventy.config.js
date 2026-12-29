const w={n:1};let z=0;
module.exports=c=>{c.addAsyncFilter("w",async()=>{await new Promise(r=>setTimeout(r,5));return w;});c.addAsyncShortcode("bump",async()=>{await new Promise(r=>setTimeout(r,5));z++;return "";});
return {dir:{input:'src'}};};
