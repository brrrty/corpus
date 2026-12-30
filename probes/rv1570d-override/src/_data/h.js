const S=Symbol.for("s");const o={a:1,in:{b:2}};const own=(v)=>Object.defineProperty(o,"own",{value:v,configurable:true});
module.exports={set(v){own(v);o[S]=v;return ""},get:()=>o};
