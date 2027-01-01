module.exports = (c) => {
  c.addNunjucksAsyncFilter("await", async (promise, callback) => {
    try { callback(null, await promise); } catch (e) { callback(e); }
  });
};
