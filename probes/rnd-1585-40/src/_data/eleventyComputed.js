async function wait(n) { for (let i = 0; i < n; i++) await null; }
const memo = new WeakMap();
module.exports = {
  one: async (data) => { const notes = data.collections.note || []; const before = data.title; if (!memo.has(notes)) memo.set(notes, {}); const m = memo.get(notes); m.one ??= wait(3).then(() => notes.length); return before + (await m.one) + notes.length; },
  two: async (data) => { const notes = data.collections.note || []; const s = data.title + data.one + ':' + JSON.stringify(notes.map((v) => Object.entries(v.data).filter(([k]) => k === 'title'))); await wait(data.w1); return Promise.resolve(s); },
};
