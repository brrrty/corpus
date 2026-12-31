module.exports = {
  first: (data) => (data.collections.note || []).length, plain: (data) => data.title + '!', graph: (data) => data.first + JSON.stringify((data.collections.note || []).map((v) => Object.keys(v.data).filter((k) => ['first','plain','graph','title'].includes(k)))),
};
