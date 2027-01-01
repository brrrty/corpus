const { EleventyServerlessBundlerPlugin } = require('@11ty/eleventy');
module.exports = (c) => {
  c.addPlugin(EleventyServerlessBundlerPlugin, { name: 'f', copyEnabled: false });
  return { dir: { input: 'src' } };
};
