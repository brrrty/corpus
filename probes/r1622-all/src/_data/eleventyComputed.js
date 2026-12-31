module.exports = {
  first: (data) => (data.collections.note || []).length, graph: async (data) => (data.first, await Promise.all((data.collections.note || []).map(async (v) => (await v.data.first, v.data.title)))).join(),
};
