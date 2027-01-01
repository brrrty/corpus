module.exports = function (c) {
  c.addFilter('prev', (col, page) => { const i = col.findIndex((x) => x.url === page.url); return col[i - 1]; });
};
