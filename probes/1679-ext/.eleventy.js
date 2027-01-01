module.exports = async function (c) {
  c.addCollection("posts", (api) => {
    const posts = api
      .getFilteredByTag("post")
      .filter((p) => !p.data.draft)
      .sort((a, b) => a.data.rank - b.data.rank);
    return posts;
  });
  c.addTemplateFormats("rev");
  c.addExtension("rev", {
    outputFileExtension: "html",
    compile: (text) => (data) => (text.startsWith("reverse") ? data.collections.posts.reverse() : data.collections.posts).map((p) => p.data.title).join(),
  });
  return { dir: { input: "src" } };
};
