const wait = async (n) => { for (let i = 0; i < n; i++) await null; };
module.exports = {
  first: async (data) => { (data.collections.note || []).length; await wait(9); return 7; }, graph: async (data) => (data.first, await Promise.all((data.collections.note || []).map(async (v) => (await null, String(v.data.first))))).join(),
};
