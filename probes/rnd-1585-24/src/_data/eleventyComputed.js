async function wait(n) { for (let i = 0; i < n; i++) await null; }
const memo = new WeakMap();
module.exports = {
  one: async (data) => { const notes = data.collections.note || []; await wait(data.w0); return data.title + ':' + notes.length; },
  two: async (data) => { const notes = data.collections.note || []; await wait(data.w1); return data.title + data.one + ':' + JSON.stringify(notes.map((v) => Object.entries(v.data).filter(([k]) => k === 'title'))); },
  three: (data) => { const notes = data.collections.note || []; const s = data.title + data.one + data.two + ':' + (data.title === data.reader ? notes.filter((v) => v.data.title === data.other).map((v) => typeof v.data.one).join() : ''); return { toString: undefined, s }.s; },
};
