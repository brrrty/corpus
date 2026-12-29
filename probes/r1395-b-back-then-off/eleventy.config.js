const w=[{n:2},{n:1},{n:3}];let z=0;
module.exports=c=>{c.addFilter("w",()=>w);c.addFilter("up",l=>l.sort((a,b)=>a.n-b.n));c.addFilter("down",l=>l.sort((a,b)=>b.n-a.n));c.addFilter("sh",l=>l.map(x=>x.n).join(""));c.addShortcode("su",()=>{w.sort((a,b)=>a.n-b.n);return "";});c.addShortcode("sd",()=>{w.sort((a,b)=>b.n-a.n);return "";});c.addShortcode("nop",()=>{z++;return "";});
return {dir:{input:'src'}};};
