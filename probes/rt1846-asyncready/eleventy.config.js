const fs = require('node:fs');
const path = require('node:path');
module.exports = (c) => {
  let ready;
  c.on('eleventy.before', async () => { await new Promise((r) => setTimeout(r, 150)); ready = { v: 'ok' }; });
  c.addGlobalData('made', async () => { await null; return ready; });
  c.addAsyncShortcode('show', async (x) => { await null; return x + ready.v; });
  return { dir: { input: 'src' } };
};
