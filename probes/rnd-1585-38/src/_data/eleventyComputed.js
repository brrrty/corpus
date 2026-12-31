async function wait(n) { for (let i = 0; i < n; i++) await null; }
const memo = new WeakMap();
module.exports = {
  one: (data) => { const notes = data.collections.note || []; return data.title + ':' + notes.length; },
  two: (data) => { const notes = data.collections.note || []; return data.title + data.one + ':' + notes.map((v) => String(v.data.two).length).join('.'); },
};
