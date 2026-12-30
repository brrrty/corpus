const h=require("./src/_data/h.js");module.exports=(c)=>{
c.addFilter("own",(x)=>String(x&&x.own)+"/"+String(x&&x[Symbol.for("s")]));
c.addGlobalData("x",{title:"x"});
return {dir:{input:"src",output:"_site"}}};
