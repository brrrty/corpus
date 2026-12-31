async function wait(n) { for (let i = 0; i < n; i++) await null; }
const memo = new WeakMap();
module.exports = {
  one: async (data) => { const notes = data.collections.note || []; await wait(data.w0); return data.title + ':' + JSON.stringify(notes.map((v) => Object.entries(v.data).filter(([k]) => k === 'title'))); },
  two: async (data) => { const notes = data.collections.note || []; const s = data.title + data.one + ':' + JSON.stringify(notes.map((v) => Object.entries(v.data).filter(([k]) => k === 'title'))); await wait(data.w1); return Promise.resolve(s); },
  three: async (data) => { const notes = data.collections.note || []; await wait(data.w2); return data.title + data.one + data.two + ':' + JSON.stringify(notes.map((v) => Object.entries(v.data).filter(([k]) => k === 'title'))); },
};
