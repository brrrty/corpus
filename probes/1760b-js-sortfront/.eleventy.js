module.exports = function (c) {
  c.addCollection('s', (a) => a.getFilteredByTag('m').sort((x, y) => x.data.order - y.data.order));
  c.addCollection('v', (a) => a.getFilteredByTag('m').map((i) => i.data.icon));
};
