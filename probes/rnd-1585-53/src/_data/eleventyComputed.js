async function wait(n) { for (let i = 0; i < n; i++) await null; }
const memo = new WeakMap();
module.exports = {
  one: (data) => { const notes = data.collections.note || []; const s = data.title + ':' + notes.length; return { toString: undefined, s }.s; },
  two: async (data) => { const notes = data.collections.note || []; const s = data.title + data.one + ':' + notes.map((v) => String(v.data.two).length).join('.'); await wait(data.w1); return Promise.resolve(s); },
  three: (data) => { const notes = data.collections.note || []; const s = data.title + data.one + data.two + ':' + notes.map((v) => String(v.data.one).length).join('.'); return { toString: undefined, s }.s; },
};
