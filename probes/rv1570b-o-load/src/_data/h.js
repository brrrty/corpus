const S=Symbol.for("s");const o={a:1,in:{b:2}};const own=(v)=>Object.defineProperty(o,"own",{value:v,configurable:true});
own("L");o[S]="L";
module.exports={o,set(v){own(v);o[S]=v;return ""},show(){return String(o.own)+"/"+String(o[S])},get:()=>o,wrap:()=>({o}),list:()=>[o]};