// A getter in a collection's result: what reading it does, and what kinds of value it gives
// (review of brrrty/brrrty#1653). One page per case.
module.exports = (c) => {
  const desc = (l) => l.sort((x, y) => (x.data.title < y.data.title ? 1 : -1));
  { // counter
    let g; let i=0;
    c.addCollection("counter1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ({ get n() { return ++i; } }); });
    c.addCollection("counter2", () => {  return g.slice(0, 1); });
    
  }
  { // counterseen
    let g; let i=0;
    c.addCollection("counterseen1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ({ get l() { i++; return g; } }); });
    c.addCollection("counterseen2", () => {  return g.slice(0, 1); });
    c.addCollection("counterseen3", () => ({ i }));
  }
  { // lazyload
    let g; let i=0, k;
    c.addCollection("lazyload1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ({ get l() { if (!k) { i++; k = g.map((p) => p.data.title); } return k; } }); });
    c.addCollection("lazyload2", () => {  return g.slice(0, 1); });
    c.addCollection("lazyload3", () => ({ i }));
  }
  { // setof
    let g; 
    c.addCollection("setof1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ({ get l() { return new Set(g.map((p) => p.data.title)); } }); });
    c.addCollection("setof2", () => { desc(g); return g.slice(0, 1); });
    
  }
  { // mapof
    let g; 
    c.addCollection("mapof1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ({ get l() { return new Map(g.map((p) => [p.data.title, 1])); } }); });
    c.addCollection("mapof2", () => { desc(g); return g.slice(0, 1); });
    
  }
  { // inst
    let g; class K { constructor(l) { this.l = l; } }
    c.addCollection("inst1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ({ get k() { return new K(g.slice()); } }); });
    c.addCollection("inst2", () => { desc(g); return g.slice(0, 1); });
    
  }
  { // protoget
    let g; class K { get l() { return g; } }
    c.addCollection("protoget1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return (new K()); });
    c.addCollection("protoget2", () => { desc(g); return g.slice(0, 1); });
    
  }
  { // fn
    let g; 
    c.addCollection("fn1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ({ get f() { return () => g[0].data.title; } }); });
    c.addCollection("fn2", () => { desc(g); return g.slice(0, 1); });
    
  }
  { // throwsfirst
    let g; let r=null;
    c.addCollection("throwsfirst1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ({ get v() { return r.x; } }); });
    c.addCollection("throwsfirst2", () => { r = { x: 7 }; return g.slice(0, 1); });
    
  }
  { // throwslater
    let g; let r={x:1};
    c.addCollection("throwslater1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ({ a: 3, get v() { return r.x; } }); });
    c.addCollection("throwslater2", () => { r = null; return g.slice(0, 1); });
    
  }
  { // undef
    let g; let r;
    c.addCollection("undef1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ({ a: 3, get v() { return r; } }); });
    c.addCollection("undef2", () => { r = 'set'; return g.slice(0, 1); });
    
  }
  { // nan
    let g; let r=NaN;
    c.addCollection("nan1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ({ get v() { return r; } }); });
    c.addCollection("nan2", () => {  return g.slice(0, 1); });
    
  }
  { // rand
    let g; 
    c.addCollection("rand1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ({ a: 3, get v() { return Math.random(); } }); });
    c.addCollection("rand2", () => { desc(g); return g.slice(0, 1); });
    
  }
  { // randlist
    let g; 
    c.addCollection("randlist1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ({ l: g, get v() { return Math.random() < 2 ? g[0].data.title : 0; } }); });
    c.addCollection("randlist2", () => { desc(g); return g.slice(0, 1); });
    
  }
  { // timeplus
    let g; let n=0;
    c.addCollection("timeplus1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ({ get v() { return Date.now() > 5 ? n : 0; }, get at() { return new Date(); } }); });
    c.addCollection("timeplus2", () => { n = 5; return g.slice(0, 1); });
    
  }
  { // elapsed
    let g; const t0=Date.now();
    c.addCollection("elapsed1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ({ get slow() { return Date.now() - t0 > 100000; }, l: g }); });
    c.addCollection("elapsed2", () => { desc(g); return g.slice(0, 1); });
    
  }
  { // elapsedlater
    let g; let t0;
    c.addCollection("elapsedlater1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ({ get done() { return t0 !== undefined && Date.now() - t0 >= 30; } }); });
    c.addCollection("elapsedlater2", () => { t0 = Date.now(); for (; Date.now() < t0 + 60;); return g.slice(0, 1); });
    
  }
  { // elapsed3
    let g; let t0=Date.now();
    c.addCollection("elapsed31", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ({ get done() { return Date.now() - t0 >= 60; } }); });
    c.addCollection("elapsed32", () => { for (const e = Date.now(); Date.now() < e + 120;); return g.slice(0, 1); });
    
  }
  { // perfget
    let g; 
    c.addCollection("perfget1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ({ get v() { return typeof performance.now() + process.hrtime().length; }, get l() { return g; } }); });
    c.addCollection("perfget2", () => { desc(g); return g.slice(0, 1); });
    
  }
  { // twice
    let g; let n=0;
    c.addCollection("twice1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ({ get v() { return n; } }); });
    c.addCollection("twice2", () => { n = 1; return g.slice(0, 1); });
    c.addCollection("twice3", () => { n = 2; return { get v() { return n; } }; }); c.addCollection("twice4", () => { n = 3; return []; });
  }
  { // back
    let g; let n=0;
    c.addCollection("back1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ({ get v() { return n; } }); });
    c.addCollection("back2", () => { n = 1; return g.slice(0, 1); });
    c.addCollection("back3", () => { n = 0; return []; });
  }
  { // lastchg
    let g; let n=0;
    c.addCollection("lastchg1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ({ get v() { return n; } }); });
    c.addCollection("lastchg2", () => {  return g.slice(0, 1); });
    c.addCollection("lastchg3", () => { n = 4; });
  }
  { // symcyc
    let g; let n=0;
    c.addCollection("symcyc1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ((() => { const o = { get self() { return o; }, get v() { return n; } }; return o; })()); });
    c.addCollection("symcyc2", () => { n = 2; return g.slice(0, 1); });
    
  }
  { // freshcyc
    let g; let n=0;
    c.addCollection("freshcyc1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ({ get o() { const a = { n }; a.a = a; return a; } }); });
    c.addCollection("freshcyc2", () => { n = 2; return g.slice(0, 1); });
    
  }
  { // setter
    let g; let n=0;
    c.addCollection("setter1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ({ get v() { return n; }, set v(x) { n = x; } }); });
    c.addCollection("setter2", () => { n = 9; return g.slice(0, 1); });
    
  }
  { // arrget
    let g; let n=0;
    c.addCollection("arrget1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ((() => { const a = [1, 2]; Object.defineProperty(a, 'v', { get() { return n; }, enumerable: true }); return a; })()); });
    c.addCollection("arrget2", () => { n = 9; return g.slice(0, 1); });
    
  }
  { // idxget
    let g; let n=0;
    c.addCollection("idxget1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ((() => { const a = [1, 2]; Object.defineProperty(a, 0, { get() { return n; }, enumerable: true }); return a; })()); });
    c.addCollection("idxget2", () => { n = 9; return g.slice(0, 1); });
    
  }
  { // nonenum
    let g; let n=0;
    c.addCollection("nonenum1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return (Object.defineProperty({ a: 1 }, 'v', { get() { return n; }, enumerable: false })); });
    c.addCollection("nonenum2", () => { n = 9; return g.slice(0, 1); });
    
  }
  { // itemset
    let g; let n=0;
    c.addCollection("itemset1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return (g.map((p) => { Object.defineProperty(p.data, 'live', { get() { return n; }, enumerable: true, configurable: true }); return p; })); });
    c.addCollection("itemset2", () => { n = 9; return g.slice(0, 1); });
    
  }
  { // nullproto
    let g; let n=0;
    c.addCollection("nullproto1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return (Object.assign(Object.create(null, { v: { get() { return n; }, enumerable: true } }), { a: 1 })); });
    c.addCollection("nullproto2", () => { n = 9; return g.slice(0, 1); });
    
  }
  { // frozen
    let g; let n=0;
    c.addCollection("frozen1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return (Object.freeze({ get v() { return n; } })); });
    c.addCollection("frozen2", () => { n = 9; return g.slice(0, 1); });
    
  }
  { // asyncget
    let g; let n=0;
    c.addCollection("asyncget1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ({ get v() { return Promise.resolve(n); } }); });
    c.addCollection("asyncget2", () => { n = 9; return g.slice(0, 1); });
    
  }
  { // mutates
    let g; const log=[];
    c.addCollection("mutates1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ({ get l() { log.push(1); return g; } }); });
    c.addCollection("mutates2", () => {  return g.slice(0, 1); });
    c.addCollection("mutates3", () => log.slice());
  }
  { // sortsin
    let g; 
    c.addCollection("sortsin1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ({ get l() { return g.sort((x, y) => (x.data.title < y.data.title ? 1 : -1)); } , p: g}); });
    c.addCollection("sortsin2", () => {  return g.slice(0, 1); });
    
  }
  { // sortsinplain
    let g; 
    c.addCollection("sortsinplain1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ({ p: g, get l() { return g.reverse(); } }); });
    c.addCollection("sortsinplain2", () => {  return g.slice(0, 1); });
    
  }
  { // revread
    let g; 
    c.addCollection("revread1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ({ p: g, get l() { return g.reverse(); } }); });
    c.addCollection("revread2", () => {  return g.slice(0, 1); });
    
  }
  { // sortedseen
    let g; 
    c.addCollection("sortedseen1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ({ get l() { return g.sort((x, y) => (x.data.title < y.data.title ? 1 : -1)); } }); });
    c.addCollection("sortedseen2", () => {  return g.slice(0, 1); });
    c.addCollection("sortedseen3", () => g.slice());
  }
  { // sortpfirst
    let g; 
    c.addCollection("sortpfirst1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ({ p: g, get l() { return g.sort((x, y) => (x.data.title < y.data.title ? 1 : -1)); } }); });
    c.addCollection("sortpfirst2", () => {  return g.slice(0, 1); });
    
  }
  { // sortpalone
    let g; 
    c.addCollection("sortpalone1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ({ p: g, get l() { return g.sort((x, y) => (x.data.title < y.data.title ? 1 : -1)); } }); });
    c.addCollection("sortpalone2", () => {  return g.slice(0, 1); });
    
  }
  { // popget
    let g; 
    c.addCollection("popget1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ({ p: g.slice(), get l() { return g.reverse()[0].data.title; } }); });
    c.addCollection("popget2", () => {  return g.slice(0, 1); });
    
  }
  { // revown
    let g; 
    c.addCollection("revown1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ({ p: g, get newest() { return g.reverse().slice(0, 1); } }); });
    c.addCollection("revown2", () => {  return g.slice(0, 1); });
    
  }
  { // revlater
    let g; 
    c.addCollection("revlater1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ({ get newest() { return g.reverse(); } }); });
    c.addCollection("revlater2", () => {  return g.slice(0, 1); });
    c.addCollection("revlater3", () => g.slice());
  }
  { // revonly
    let g; 
    c.addCollection("revonly1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ({ p: g, get l() { return g.reverse(); } }); });
    c.addCollection("revonly2", () => {  return g.slice(0, 1); });
    
  }
  { // url
    let g; let u='https://a.example/1';
    c.addCollection("url1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ({ get v() { return new URL(u); } }); });
    c.addCollection("url2", () => { u = 'https://a.example/2'; return g.slice(0, 1); });
    
  }
  { // regexp
    let g; let u='a';
    c.addCollection("regexp1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ({ get v() { return new RegExp(u); } }); });
    c.addCollection("regexp2", () => { u = 'b'; return g.slice(0, 1); });
    
  }
  { // buffer
    let g; let u='a';
    c.addCollection("buffer1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ({ get v() { return Buffer.from(u); } }); });
    c.addCollection("buffer2", () => { u = 'b'; return g.slice(0, 1); });
    
  }
  { // boxed
    let g; let u='a';
    c.addCollection("boxed1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ({ get v() { return new String(u); } }); });
    c.addCollection("boxed2", () => { u = 'b'; return g.slice(0, 1); });
    
  }
  { // mapin
    let g; 
    c.addCollection("mapin1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ({ get byTitle() { return { m: [new Map(g.map((p, i) => [p.data.title, i]))] }; } }); });
    c.addCollection("mapin2", () => { desc(g); return g.slice(0, 1); });
    
  }
  { // mapstill
    let g; 
    c.addCollection("mapstill1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ({ p: g.slice(), get m() { return new Map([['a', 1]]); } }); });
    c.addCollection("mapstill2", () => { desc(g); return g.slice(0, 1); });
    
  }
  { // mapsame
    let g; const m = new Map([['a', 1]]);
    c.addCollection("mapsame1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ({ get m() { return m; } }); });
    c.addCollection("mapsame2", () => { m.set('b', 2); return g.slice(0, 1); });
    
  }
  { // mapplain
    let g; const m = new Map([['a', 1]]);
    c.addCollection("mapplain1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ({ m }); });
    c.addCollection("mapplain2", () => { m.set('b', 2); return g.slice(0, 1); });
    
  }
  { // symarr
    let g; let n=0;
    c.addCollection("symarr1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ({ get v() { return [n, , 3]; } }); });
    c.addCollection("symarr2", () => { n = 9; return g.slice(0, 1); });
    
  }
  { // nullobj
    let g; let n=0;
    c.addCollection("nullobj1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ({ get v() { return Object.assign(Object.create(null), { n }); } }); });
    c.addCollection("nullobj2", () => { n = 9; return g.slice(0, 1); });
    
  }
  { // revnone
    let g; 
    c.addCollection("revnone1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ({ posts: g, get newest() { return g.reverse(); } }); });
    c.addCollection("revnone2", () => {  return g.slice(0, 1); });
    
  }
  { // revloop
    let g; 
    c.addCollection("revloop1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return ({ posts: g, get newest() { return g.reverse(); } }); });
    c.addCollection("revloop2", () => {  return g.slice(0, 1); });
    
  }
  c.addFilter("t", (l) => l.map((p) => p.data.title).join(""));
  return { dir: { input: "src" } };
};
