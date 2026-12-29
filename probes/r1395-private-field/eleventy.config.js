class B{#n=1;get v(){return this.#n;}up(){this.#n++;}}const w=new B();
module.exports=c=>{c.addFilter("w",()=>w);c.addShortcode("add",()=>{w.up();return "";});
return {dir:{input:'src'}};};
