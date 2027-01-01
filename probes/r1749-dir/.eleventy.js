const { EleventyServerlessBundlerPlugin } = require('@11ty/eleventy');
module.exports = (c) => {
  c.addPlugin(EleventyServerlessBundlerPlugin, { name: 'f', functionsDir: './netlify/functions/' });
  return { dir: { input: 'src' } };
};
