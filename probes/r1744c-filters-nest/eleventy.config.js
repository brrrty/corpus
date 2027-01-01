class Store { constructor() { this.u = 1; } }
module.exports = function (c) {
  c.addGlobalData("store", { name: "N", u: new Set(["x"]), list: [new Store(), "b"] });
  c.addFilter("pick",(l,k)=>l.map(i=>i.data[k]));c.addFilter("by",(l,t)=>l.filter(i=>i.data.title===t));c.addFilter("wrap",function(l){return {ctx:{...this.ctx},n:l.length,page:this.page.url};});c.addAsyncFilter("aw",async(l)=>l.map(i=>({...i,data:{...i.data}})));
  return { dir: { input: "src" } };
};
