module.exports = {
  first: (data) => JSON.stringify((data.collections.note || []).map((v) => Object.entries(v.data).filter(([k]) => ['plain','title','first'].includes(k)))), plain: (data) => data.title + '!',
};
