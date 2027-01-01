module.exports = (c) => { c.addPlugin(c.resolvePlugin("@11ty/eleventy/html-base-plugin")); return { pathPrefix: '/a b/c/', dir: { input: 'src' } }; };
