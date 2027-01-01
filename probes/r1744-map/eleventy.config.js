class Store { constructor(){ this.u = 1; } get g(){return 2;} }
module.exports=function(c){c.addGlobalData("byTag",()=>new Map([["a",new Set([1,2])]]));return {dir:{input:"src"}};};
