module.exports = { permalink: (data) => data.title === "T" ? "/cp/" + data.page.fileSlug + ".html" : data.permalink };
