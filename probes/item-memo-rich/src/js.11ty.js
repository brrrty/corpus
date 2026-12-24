module.exports = { data: { permalink: "/js.txt" }, render({ collections: { posts } }) {
  return posts.map((p) => [this.known(p), this.kept(p), posts.indexOf(this.mine(p.data.title)), this.mine(p.data.title) === p].join()).join("\n");
} };
