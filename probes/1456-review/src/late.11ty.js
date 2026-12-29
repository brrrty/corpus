const see = require("../see.js");
module.exports = class {
  data() { return { pagination: { data: "list", size: 1, alias: "it" }, title: "own", early: "own", arr: ["a"], eleventyComputed: {
    early: (d) => "E " + d.it, title: (d) => `F ${d.collections.posts.length}`, arr: (d) => (d.collections.posts.length > 5 ? [] : d.arr),
    after: (d) => `${d.collections.posts.length} ${see(d)} ${see(d, "early")} ${see(d, "arr")}` }, permalink: (d) => `/late/${d.it}/` }; }
  render(d) { return see(d) + "\n" + see(d, "early") + "\n" + see(d, "arr") + "\n" + d.after; }
};
