class Store { constructor(){ this.u = 1; } get g(){return 2;} }
module.exports=function(c){c.addGlobalData("store",()=>new Store());c.addGlobalData("bag",new Set([1]));return {dir:{input:"src"}};};
