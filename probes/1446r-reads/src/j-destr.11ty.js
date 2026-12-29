module.exports = class { data() { return { eleventyExcludeFromCollections: true }; } render(d) { return `[${(({slug, ...r}) => JSON.stringify(r))(d.site.meta)}]`; } };
