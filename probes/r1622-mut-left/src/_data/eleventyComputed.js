module.exports = {
  first: (data) => ((data.collections.note || []).length, { n: 1 }), graph: (data) => { data.first; const o = (data.collections.note || []).filter((v) => v.url !== data.page.url && v.data.first).map((v) => v.data.first); setTimeout(() => o.forEach((x) => x.n++), 1); return data.title; },
};
