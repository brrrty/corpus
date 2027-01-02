module.exports = { eleventyComputed: { permalink: (data) => "/cp/" + data.page.fileSlug + data.pagination.pageNumber + ".html" } };
