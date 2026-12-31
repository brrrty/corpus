async function wait(n) { for (let i = 0; i < n; i++) await null; }
const memo = new WeakMap();
module.exports = {
  one: async (data) => { const notes = data.collections.note || []; const s = data.title + ':' + JSON.stringify(notes.map((v) => Object.entries(v.data).filter(([k]) => k === 'title'))); await wait(data.w0); return Promise.resolve(s); },
  two: async (data) => { const notes = data.collections.note || []; const s = data.title + data.one + ':' + notes.map((v) => String(v.data.two).length).join('.'); await wait(data.w1); return Promise.resolve(s); },
  three: (data) => { const notes = data.collections.note || []; return data.title + data.one + data.two + ':' + (data.title === data.reader ? notes.filter((v) => v.data.title === data.other).map((v) => typeof v.data.two).join() : ''); },
};
