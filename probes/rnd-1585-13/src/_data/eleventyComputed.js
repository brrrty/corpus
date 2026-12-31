async function wait(n) { for (let i = 0; i < n; i++) await null; }
const memo = new WeakMap();
module.exports = {
  one: (data) => { const notes = data.collections.note || []; const s = data.title + ':' + JSON.stringify(notes.map((v) => Object.entries(v.data).filter(([k]) => k === 'title'))); return { toString: undefined, s }.s; },
  two: async (data) => { const notes = data.collections.note || []; await wait(data.w1); return data.title + data.one + ':' + JSON.stringify(notes.map((v) => Object.entries(v.data).filter(([k]) => k === 'title'))); },
  three: (data) => { const notes = data.collections.note || []; const s = data.title + data.one + data.two + ':' + JSON.stringify(notes.map((v) => Object.entries(v.data).filter(([k]) => k === 'title'))); return { toString: undefined, s }.s; },
};
