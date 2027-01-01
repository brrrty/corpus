module.exports = async function (c) {
  c.addCollection("posts", (api) => {
    const posts = api
      .getFilteredByTag("post")
      .filter((p) => !p.data.draft)
      .sort((a, b) => a.data.rank - b.data.rank);
    return posts;
  });
  const webc = await import("@11ty/eleventy-plugin-webc");
  c.addPlugin(webc.default);
  return { dir: { input: "src" } };
};
