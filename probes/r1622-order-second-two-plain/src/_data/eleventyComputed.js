module.exports = {
  first: (data) => (data.collections.note || []).length, plain: (data) => data.title + '!', graph: (data) => data.first + JSON.stringify((data.collections.note || []).map((v) => Object.entries(v.data).filter(([k]) => ['plain','title'].includes(k)))),
};
