const { EleventyServerlessBundlerPlugin } = require('@11ty/eleventy');
module.exports = (c) => {
  c.addPlugin(EleventyServerlessBundlerPlugin, { name: 'f' });
  return { dir: { input: 'src' } };
};
