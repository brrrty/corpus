module.exports = {
  data: {
    eleventyExcludeFromCollections: true,
    pagination: { data: "collections", size: 1, alias: "tag", filter: ["all", "posts", "cats"] },
    permalink: (d) => `fnkeys/${d.tag}-${d.collections[d.tag].length}.txt`,
    eleventyComputed: {
      k: (d) => Object.keys(d.collections).join(","),
      n: (d) => d.collections[d.tag].length,
    },
  },
  render: (d) => `k=${d.k}\nn=${d.n}\n`,
};
