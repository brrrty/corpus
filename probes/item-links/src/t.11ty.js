module.exports = class {
  data() { return { permalink: "/t.txt" }; }
  render({ collections }) {
    return collections.snips.map((s) => `${s.data.title} ${s.data.prevPost?.data.title} ${s.data.nextPost?.data.prevPost.data.title}`).join("\n");
  }
};
