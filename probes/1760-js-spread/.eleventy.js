module.exports=function(c){c.addCollection("s",a=>a.getFilteredByTag("m").map(i=>({url:i.url,data:{...i.data}})).sort((x,y)=>x.data.order-y.data.order))};
