module.exports = { eleventyComputed: { permalink: (data) => ({ build: "/cp/" + data.page.fileSlug + ".html" }) } };
