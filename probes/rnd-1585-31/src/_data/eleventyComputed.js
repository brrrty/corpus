async function wait(n) { for (let i = 0; i < n; i++) await null; }
const memo = new WeakMap();
module.exports = {
  one: (data) => { const notes = data.collections.note || []; const s = data.title + ':' + (data.title === data.reader ? notes.filter((v) => v.data.title === data.other).map((v) => typeof v.data.three).join() : ''); return { toString: undefined, s }.s; },
  two: (data) => { const notes = data.collections.note || []; return data.title + data.one + ':' + notes.map((v) => String(v.data.three).length).join('.'); },
  three: (data) => { const notes = data.collections.note || []; return data.title + data.one + data.two + ':' + JSON.stringify(notes.map((v) => Object.entries(v.data).filter(([k]) => k === 'title'))); },
};
