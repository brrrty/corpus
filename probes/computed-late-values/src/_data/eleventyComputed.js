const show = (v) => typeof v + ":" + JSON.stringify(v);
module.exports = {
  arr: async (data) => data.collections.note.map(v => v.url),
  num: (data) => data.collections.note.length,
  chain: (data) => data.arr.length,
  plain: (data) => "p-" + data.title,
  probe: (data) => JSON.stringify(data.collections.note.map(v => ({
    u: v.url, arr: show(v.data.arr), num: show(v.data.num), chain: show(v.data.chain), plain: show(v.data.plain), probe: show(v.data.probe), tmpl: show(v.data.tmpl),
  }))),
};
