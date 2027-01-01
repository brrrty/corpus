module.exports = (c) => {
  const fn = async function () { await new Promise(r=>setTimeout(r,2)); this.page.z=1; return this.page.url; };
  c.addAsyncFilter('f', fn); c.addAsyncShortcode('s', fn);
  return { dir: { input: "src" } };
};
