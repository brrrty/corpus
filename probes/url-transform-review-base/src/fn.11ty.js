exports.data = { permalink: (d) => "/fn/" + d.page.fileSlug + ".html" };
exports.render = function (d) { return this.page.url + " " + d.page.url; };
