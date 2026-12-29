module.exports = class { data() { return { eleventyExcludeFromCollections: true }; } render(d) { return `[${Object.keys(d.collections.post[0].data.origin.data.settings.iso)}]`; } };
