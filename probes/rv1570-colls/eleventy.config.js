const h=require("./src/_data/h.js");module.exports=(c)=>{
c.addFilter("own",(x)=>String(x&&x.own)+"/"+String(x&&x[Symbol.for("s")]));
c.addFilter("same",(x)=>x);
c.addFilter("set",(v)=>h.set(v));
c.addShortcode("ctxown",function(){return String(this.ctx&&this.ctx.h&&this.ctx.h.o.own)});
c.addFilter("show",()=>h.show());
c.addCollection("k",(a)=>a.getAll().map((p)=>p.data.h.o));
return {dir:{input:"src",output:"_site"}}};