module.exports = (c) => {
  const fn = async function () { await 1; await new Promise(r=>setTimeout(r,2)); return this.page.url; };
  c.addAsyncFilter('f', fn); c.addAsyncShortcode('s', fn);
  return { dir: { input: "src" } };
};
