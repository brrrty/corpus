module.exports=function(c){c.addFilter("t",l=>l.map(i=>({...i.data}).title).join());c.addFilter("ks",l=>l.map(i=>Object.entries(i.data).filter(([k])=>k=="title").join()).join())};
