module.exports = function (c) {
  c.addCollection('w', (a) => { const l = a.getFilteredByTag('m'); l.forEach((i, n) => { i.data.nth = n; i.extra = 'e' + n; }); return l; });
};
