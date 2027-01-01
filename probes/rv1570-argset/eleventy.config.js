const h=require("./src/_data/h.js");module.exports=(c)=>{
c.addFilter("own",(x)=>String(x&&x.own)+"/"+String(x&&x[Symbol.for("s")]));
c.addFilter("same",(x)=>x);
c.addFilter("set",(v)=>h.set(v));
c.addShortcode("ctxown",function(){return String(this.ctx&&this.ctx.h&&this.ctx.h.o.own)});
c.addFilter("show",()=>h.show());
c.addFilter("mut",(x)=>{Object.defineProperty(x,"own",{value:"m",configurable:true});x[S2]="m";return ""});const S2=Symbol.for("s");
return {dir:{input:"src",output:"_site"}}};