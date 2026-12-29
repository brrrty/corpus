let q=0;class D{constructor(t){this.t=t;this.c=null;}get week(){return this.c??=(this.t%7);}}
module.exports=c=>{c.addFilter("dt",t=>{q++;return new D(t);});c.addFilter("fmt",d=>{q++;return "w"+d.week;});
return {dir:{input:'src'}};};
