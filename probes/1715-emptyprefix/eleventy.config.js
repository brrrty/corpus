module.exports = (c) => { c.addPlugin(c.resolvePlugin("@11ty/eleventy/html-base-plugin")); return { pathPrefix: '', dir: { input: 'src' } }; };
