// `this.page` in a paginated JavaScript template, as the HTML base plugin's filter sees it.
exports.data = { items: ["a", "b", "c"], pagination: { data: "items", size: 1 }, permalink: (d) => `/paged/${d.pagination.pageNumber}/` };
exports.render = function (d) {
  return `own: ${d.page.url}\nthis: ${this.page.url}\nhtml: ${this.htmlBaseUrl("x", "https://x.org/")}\n`;
};
