async function wait(n) { for (let i = 0; i < n; i++) await null; }
const memo = new WeakMap();
module.exports = {
  one: (data) => { const notes = data.collections.note || []; return data.title + ':' + (data.title === data.reader ? notes.filter((v) => v.data.title === data.other).map((v) => typeof v.data.one).join() : ''); },
  two: async (data) => { const notes = data.collections.note || []; const s = data.title + data.one + ':' + JSON.stringify(notes.map((v) => Object.entries(v.data).filter(([k]) => k === 'title'))); await wait(data.w1); return Promise.resolve(s); },
};
