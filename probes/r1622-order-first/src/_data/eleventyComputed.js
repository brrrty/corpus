module.exports = {
  first: (data) => JSON.stringify((data.collections.note || []).map((v) => Object.keys(v.data).filter((k) => ['first','plain','graph','title'].includes(k)))), plain: (data) => data.title + '!',
};
