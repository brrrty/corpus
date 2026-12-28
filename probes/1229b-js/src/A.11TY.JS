module.exports = class { render(d) { return [d.page.inputPath, d.page.url, d.page.fileSlug, d.page.filePathStem, d.title].join("|"); } };
