async function wait(n) { for (let i = 0; i < n; i++) await null; }
const memo = new WeakMap();
module.exports = {
  one: (data) => { const notes = data.collections.note || []; const s = data.title + ':' + JSON.stringify(notes.map((v) => Object.entries(v.data).filter(([k]) => k === 'title'))); return { toString: undefined, s }.s; },
  two: async (data) => { const notes = data.collections.note || []; const before = data.title + data.one; if (!memo.has(notes)) memo.set(notes, {}); const m = memo.get(notes); m.two ??= wait(3).then(() => notes.length); return before + (await m.two) + JSON.stringify(notes.map((v) => Object.entries(v.data).filter(([k]) => k === 'title'))); },
  three: async (data) => { const notes = data.collections.note || []; const before = data.title + data.one + data.two; if (!memo.has(notes)) memo.set(notes, {}); const m = memo.get(notes); m.three ??= wait(3).then(() => notes.length); return before + (await m.three) + (data.title === data.reader ? notes.filter((v) => v.data.title === data.other).map((v) => typeof v.data.two).join() : ''); },
};
