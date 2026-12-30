module.exports=c=>{let kept="init";
c.addFilter("push9",l=>{l.push(9);return ""});c.addFilter("keep",l=>{kept=l;return ""});
c.addFilter("was",()=>kept==="init"?"init":"kept");
c.addFilter("same",l=>String(l===kept));return {dir:{input:"src"}}}
