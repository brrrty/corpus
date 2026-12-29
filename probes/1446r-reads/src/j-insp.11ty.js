module.exports = class { data() { return { eleventyExcludeFromCollections: true }; } render(d) { return `[${require('util').inspect(d.site.meta)}]`; } };
