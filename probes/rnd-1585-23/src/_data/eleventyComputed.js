async function wait(n) { for (let i = 0; i < n; i++) await null; }
const memo = new WeakMap();
module.exports = {
  one: async (data) => { const notes = data.collections.note || []; const s = data.title + ':' + notes.length; await wait(data.w0); return Promise.resolve(s); },
  two: (data) => { const notes = data.collections.note || []; return data.title + data.one + ':' + JSON.stringify(notes.map((v) => Object.entries(v.data).filter(([k]) => k === 'title'))); },
  three: async (data) => { const notes = data.collections.note || []; const before = data.title + data.one + data.two; if (!memo.has(notes)) memo.set(notes, {}); const m = memo.get(notes); m.three ??= wait(3).then(() => notes.length); return before + (await m.three) + JSON.stringify(notes.map((v) => Object.entries(v.data).filter(([k]) => k === 'title'))); },
};
