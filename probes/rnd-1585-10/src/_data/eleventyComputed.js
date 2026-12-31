async function wait(n) { for (let i = 0; i < n; i++) await null; }
const memo = new WeakMap();
module.exports = {
  one: async (data) => { const notes = data.collections.note || []; const before = data.title; if (!memo.has(notes)) memo.set(notes, {}); const m = memo.get(notes); m.one ??= wait(3).then(() => notes.length); return before + (await m.one) + notes.length; },
  two: (data) => { const notes = data.collections.note || []; const s = data.title + data.one + ':' + (data.title === data.reader ? notes.filter((v) => v.data.title === data.other).map((v) => typeof v.data.three).join() : ''); return { toString: undefined, s }.s; },
  three: async (data) => { const notes = data.collections.note || []; await wait(data.w2); return data.title + data.one + data.two + ':' + notes.map((v) => String(v.data.two).length).join('.'); },
};
