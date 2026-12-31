async function wait(n) { for (let i = 0; i < n; i++) await null; }
const memo = new WeakMap();
module.exports = {
  one: async (data) => { const notes = data.collections.note || []; await wait(data.w0); return data.title + ':' + notes.length; },
  two: async (data) => { const notes = data.collections.note || []; const before = data.title + data.one; if (!memo.has(notes)) memo.set(notes, {}); const m = memo.get(notes); m.two ??= wait(3).then(() => notes.length); return before + (await m.two) + JSON.stringify(notes.map((v) => Object.entries(v.data).filter(([k]) => k === 'title'))); },
};
