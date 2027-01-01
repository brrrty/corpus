class Store { constructor(){ this.u = 1; } get g(){return 2;} }
module.exports=function(c){c.addGlobalData("o",{allowed:new Set(["x"])});return {dir:{input:"src"}};};
