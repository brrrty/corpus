async function wait(n) { for (let i = 0; i < n; i++) await null; }
const memo = new WeakMap();
module.exports = {
  one: async (data) => { const notes = data.collections.note || []; await wait(data.w0); return data.title + ':' + JSON.stringify(notes.map((v) => Object.entries(v.data).filter(([k]) => k === 'title'))); },
  two: (data) => { const notes = data.collections.note || []; const s = data.title + data.one + ':' + JSON.stringify(notes.map((v) => Object.entries(v.data).filter(([k]) => k === 'title'))); return { toString: undefined, s }.s; },
  three: (data) => { const notes = data.collections.note || []; return data.title + data.one + data.two + ':' + notes.map((v) => String(v.data.one).length).join('.'); },
};
