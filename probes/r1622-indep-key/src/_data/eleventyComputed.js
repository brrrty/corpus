module.exports = {
  first: (data) => (data.collections.note || []).length, plain: (data) => data.title + '!', graph: (data) => data.first + data.plain + JSON.stringify((data.collections.note || []).map((v) => [v.data.plain, Object.keys(v.data)])),
};
