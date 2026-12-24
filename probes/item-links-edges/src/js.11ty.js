module.exports = { data: { permalink: "/js.txt" }, render({ collections: { posts, nexts } }) {
  return posts.map((p) => [posts.indexOf(p.data.nextPost), p.data.self === p, p.data.nextPost?.data.prevPost === p, nexts.includes(p), "nav" in p.data, p.data.siblings.map((s) => posts.indexOf(s)).join("")].join()).join("\n");
} };
