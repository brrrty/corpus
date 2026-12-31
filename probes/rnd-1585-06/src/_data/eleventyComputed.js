async function wait(n) { for (let i = 0; i < n; i++) await null; }
const memo = new WeakMap();
module.exports = {
  one: async (data) => { const notes = data.collections.note || []; const s = data.title + ':' + notes.map((v) => String(v.data.one).length).join('.'); await wait(data.w0); return Promise.resolve(s); },
  two: (data) => { const notes = data.collections.note || []; return data.title + data.one + ':' + JSON.stringify(notes.map((v) => Object.entries(v.data).filter(([k]) => k === 'title'))); },
};
