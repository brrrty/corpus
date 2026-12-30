module.exports = (c) => {
let last=null; c.addGlobalData("eleventyComputed.a", () => (data) => { if(last) last.next=data.page.fileSlug; last={next:"none"}; const junk=[]; for(let i=0;i<300000;i++) junk.push({i}); return last; });
  return { dir: { input: "src" } };
};
