module.exports=function(c){c.addCollection("s",a=>a.getFilteredByTag("m").sort((x,y)=>x.data.order-y.data.order))};
