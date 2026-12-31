async function wait(n) { for (let i = 0; i < n; i++) await null; }
const memo = new WeakMap();
module.exports = {
  one: (data) => { const notes = data.collections.note || []; return data.title + ':' + (data.title === data.reader ? notes.filter((v) => v.data.title === data.other).map((v) => typeof v.data.three).join() : ''); },
  two: async (data) => { const notes = data.collections.note || []; const before = data.title + data.one; if (!memo.has(notes)) memo.set(notes, {}); const m = memo.get(notes); m.two ??= wait(3).then(() => notes.length); return before + (await m.two) + JSON.stringify(notes.map((v) => Object.entries(v.data).filter(([k]) => k === 'title'))); },
  three: (data) => { const notes = data.collections.note || []; const s = data.title + data.one + data.two + ':' + JSON.stringify(notes.map((v) => Object.entries(v.data).filter(([k]) => k === 'title'))); return { toString: undefined, s }.s; },
};
