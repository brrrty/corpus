// Which phase each call is made in: every page's content before any layout or transform?
const fs = require("fs");
const calls = [];
let contents = 0;
module.exports = (c) => {
  c.addFilter("inContent", (name) => { contents++; calls.push(`content ${name}`); return `c:${name}`; });
  c.addFilter("inLayout", (name) => { calls.push(`layout ${name}`); return `after ${contents}`; });
  // 11ty 1.x has no addAsyncFilter.
  if (!c.addAsyncFilter) c.addFilter("slowContent", (name) => { contents++; calls.push(`content ${name}`); return `s:${name}`; });
  else c.addAsyncFilter("slowContent", async (name) => {
    calls.push(`content-start ${name}`);
    await new Promise((r) => setTimeout(r, 200));
    contents++; calls.push(`content ${name}`); return `s:${name}`;
  });
  c.addTransform("t", (html, out) => { calls.push(`transform ${out}`); return html; });
  c.on(c.addAsyncFilter ? "eleventy.after" : "afterBuild", () => fs.writeFileSync("calls.log", calls.join("\n") + "\n"));
  return { dir: { input: "src", output: "_site" } };
};
