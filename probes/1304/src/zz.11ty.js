module.exports = class {
  data() { return { permalink: "/items/" }; }
  render(data) { return data.collections.posts.map((i) => `${i.data.title}|${({ ...i.data }).title}|${Object.keys(i.data).includes("title")}`).join("\n"); }
};
