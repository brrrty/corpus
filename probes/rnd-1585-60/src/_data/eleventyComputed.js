async function wait(n) { for (let i = 0; i < n; i++) await null; }
const memo = new WeakMap();
module.exports = {
  one: (data) => { const notes = data.collections.note || []; return data.title + ':' + notes.map((v) => String(v.data.two).length).join('.'); },
  two: (data) => { const notes = data.collections.note || []; const s = data.title + data.one + ':' + (data.title === data.reader ? notes.filter((v) => v.data.title === data.other).map((v) => typeof v.data.two).join() : ''); return { toString: undefined, s }.s; },
};
