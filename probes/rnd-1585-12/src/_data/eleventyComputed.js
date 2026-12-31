async function wait(n) { for (let i = 0; i < n; i++) await null; }
const memo = new WeakMap();
module.exports = {
  one: async (data) => { const notes = data.collections.note || []; await wait(data.w0); return data.title + ':' + notes.length; },
  two: async (data) => { const notes = data.collections.note || []; const s = data.title + data.one + ':' + JSON.stringify(notes.map((v) => Object.entries(v.data).filter(([k]) => k === 'title'))); await wait(data.w1); return Promise.resolve(s); },
  three: (data) => { const notes = data.collections.note || []; const s = data.title + data.one + data.two + ':' + notes.map((v) => String(v.data.three).length).join('.'); return { toString: undefined, s }.s; },
};
