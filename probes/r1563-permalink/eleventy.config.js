const early=[{t:'a'},{t:'b'},{t:'c'}]; const box={list:early}; let n=0; const names=['a','b','c'];
module.exports=(c)=>{
 c.addFilter('early',()=>early);
 c.addFilter('earlyAsync',async()=>{await null;return early;});
 c.addFilter('box',()=>box);
 c.addFilter('n',()=>n);
 c.addFilter('names',()=>names.join());
 c.addShortcode('flip',()=>{early.reverse();n++;names.reverse();return 'flipped';});
 c.addShortcode('maybe',(x)=>{if(x)early.reverse();return 'flipped';});
 c.addPairedShortcode('pflip',(b)=>{early.reverse();return 'flipped';});
 c.addAsyncShortcode('aflip',async()=>{await null;early.reverse();return 'flipped';});
 c.addFilter('fflip',(x)=>{early.reverse();return 'flipped';});
 c.addShortcode('via',function(){return this.ctx?'flipped':'flipped';});
 return {dir:{input:'src'},markdownTemplateEngine:'njk'};
};
