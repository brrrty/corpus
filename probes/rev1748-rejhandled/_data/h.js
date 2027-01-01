module.exports = { f: () => { const p = Promise.reject(new Error("seen")); p.catch(() => {}); return p; } };
