module.exports = {
  first: (data) => (data.collections.note || []).length, lit: 'x', graph: (data) => data.first + data.lit + JSON.stringify((data.collections.note || []).map((v) => Object.entries(v.data).filter(([k]) => k === 'title'))),
};
