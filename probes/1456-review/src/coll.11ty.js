const see = require("../see.js");
module.exports = class {
  data() { return { pagination: { data: "collections.posts", size: 1, alias: "post" }, title: "own", eleventyComputed: {
    title: (d) => "P " + d.post.url, n: (d) => `${d.collections.posts.length} ${see(d)}` }, permalink: "/coll/" }; }
  render(d) { return see(d) + "\n" + d.n; }
};
