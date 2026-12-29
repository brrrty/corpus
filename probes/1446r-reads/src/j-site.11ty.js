module.exports = class { data() { return { eleventyExcludeFromCollections: true }; } render(d) { return `[${d.site.meta.extra}]`; } };
