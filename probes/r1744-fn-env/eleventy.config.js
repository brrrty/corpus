class Store { constructor(){ this.u = 1; } get g(){return 2;} }
module.exports=function(c){c.addGlobalData("env",process.env);return {dir:{input:"src"}};};
