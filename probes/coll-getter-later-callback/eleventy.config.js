// A collection's result with a getter, and what a later callback changes under it (review of
// brrrty/brrrty#1653). One page per case.
module.exports = (c) => {
  const desc = (l) => l.sort((x, y) => (x.data.title < y.data.title ? 1 : -1));
  { // plain
    let g;
    
    c.addCollection("plain1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return { get l() { return g; } }; });
    c.addCollection("plain2", () => { desc(g); return g.slice(0, 1); });
  }
  { // copy
    let g;
    
    c.addCollection("copy1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return { get l() { return g.slice(); } }; });
    c.addCollection("copy2", () => { desc(g); return g.slice(0, 1); });
  }
  { // first
    let g;
    
    c.addCollection("first1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return { l: g, get f() { return g[0].data.title; } }; });
    c.addCollection("first2", () => { desc(g); return g.slice(0, 1); });
  }
  { // nested
    let g;
    
    c.addCollection("nested1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return { a: [{ get l() { return { q: g }; } }] }; });
    c.addCollection("nested2", () => { desc(g); return g.slice(0, 1); });
  }
  { // inarray
    let g;
    
    c.addCollection("inarray1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return g.map((p) => ({ get u() { return p.data.title; } })); });
    c.addCollection("inarray2", () => { desc(g); return g.slice(0, 1); });
  }
  { // objmut
    let g;
    const o = { n: 1 };
    c.addCollection("objmut1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return { get m() { return o; } }; });
    c.addCollection("objmut2", () => { o.n = 2; return g.slice(0, 1); });
  }
  { // objmutplain
    let g;
    const o = { n: 1 };
    c.addCollection("objmutplain1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return { m: o }; });
    c.addCollection("objmutplain2", () => { o.n = 2; return g.slice(0, 1); });
  }
  { // listmut
    let g;
    const o = [1];
    c.addCollection("listmut1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return { get m() { return o; } }; });
    c.addCollection("listmut2", () => { o.push(2); return g.slice(0, 1); });
  }
  { // memo
    let g;
    let k;
    c.addCollection("memo1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return { get l() { return (k ??= g.slice()); } }; });
    c.addCollection("memo2", () => { desc(g); return g.slice(0, 1); });
  }
  { // api
    let g;
    let api;
    c.addCollection("api1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return (api = col, { get l() { return api.getFilteredByGlob('src/p/*.md'); } }); });
    c.addCollection("api2", () => { desc(g); return g.slice(0, 1); });
  }
  { // itemkey
    let g;
    
    c.addCollection("itemkey1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return { get p() { return g[0]; } }; });
    c.addCollection("itemkey2", () => { g[0].data.extra = 'x'; return g.slice(0, 1); });
  }
  { // accum
    let g;
    let n = 0;
    c.addCollection("accum1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return { l: g.slice(), get m() { return n; } }; });
    c.addCollection("accum2", () => { n = 5; return g.slice(0, 1); });
  }
  { // spread
    let g;
    
    c.addCollection("spread1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return { ...{ get l() { return g; } } }; });
    c.addCollection("spread2", () => { desc(g); return g.slice(0, 1); });
  }
  { // async
    let g;
    
    c.addCollection("async1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return Promise.resolve({ get l() { return g; } }); });
    c.addCollection("async2", () => { desc(g); return g.slice(0, 1); });
  }
  { // asyncd2
    let g;
    
    c.addCollection("asyncd21", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return { get l() { return g; } }; });
    c.addCollection("asyncd22", async () => { await 0; desc(g); return g.slice(0, 1); });
  }
  { // nowquiet
    let g;
    
    c.addCollection("nowquiet1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return { l: g.slice(), get m() { return Date.now(); } }; });
    c.addCollection("nowquiet2", () => { for (const e = Date.now(); Date.now() < e + 5;); return g.slice(0, 1); });
  }
  { // date
    let g;
    
    c.addCollection("date1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return { get m() { return new Date(g[0].date); } }; });
    c.addCollection("date2", () => { desc(g); return g.slice(0, 1); });
  }
  c.addFilter("t", (l) => l.map((p) => p.data.title).join(""));
  c.addFilter("iso", (d) => d.toISOString());
  return { dir: { input: "src" } };
};
