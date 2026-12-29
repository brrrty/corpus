module.exports = class { data() { return { eleventyExcludeFromCollections: true }; } render(d) { return `[${JSON.stringify(d.collections.post[0].data.origin)}]`; } };
