async function wait(n) { for (let i = 0; i < n; i++) await null; }
const memo = new WeakMap();
module.exports = {
  one: async (data) => { const notes = data.collections.note || []; await wait(data.w0); return data.title + ':' + notes.map((v) => String(v.data.one).length).join('.'); },
  two: (data) => { const notes = data.collections.note || []; const s = data.title + data.one + ':' + notes.map((v) => String(v.data.one).length).join('.'); return { toString: undefined, s }.s; },
};
