module.exports = { eleventyComputed: { permalink: (data) => data.page.fileSlug === "a" ? false : "/q/b.html" } };
