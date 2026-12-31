async function wait(n) { for (let i = 0; i < n; i++) await null; }
const memo = new WeakMap();
module.exports = {
  one: async (data) => { const notes = data.collections.note || []; const s = data.title + ':' + notes.length; await wait(data.w0); return Promise.resolve(s); },
  two: async (data) => { const notes = data.collections.note || []; await wait(data.w1); return data.title + data.one + ':' + (data.title === data.reader ? notes.filter((v) => v.data.title === data.other).map((v) => typeof v.data.two).join() : ''); },
};
