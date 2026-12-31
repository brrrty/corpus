module.exports = {
  first: (data) => (data.collections.note || []).length, graph: (data) => data.first + (data.collections.note || []).filter((v) => v.url === data.page.url).map((v) => String(v.data.first)).join(),
};
