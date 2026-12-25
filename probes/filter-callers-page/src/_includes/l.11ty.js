exports.render = function (d) {
  return `own: ${d.page.url}\nthis: ${this.page.url}\nurl: ${this.locale_url("/about/")}\n${d.content}`;
};
