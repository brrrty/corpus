module.exports = (c) => {
const list=[]; c.addGlobalData("eleventyComputed", { x: { a: (data) => { list.push(data.page.fileSlug); return list; } } });
  return { dir: { input: "src" } };
};
