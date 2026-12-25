module.exports = async () => { await new Promise((r) => setTimeout(r, Math.random() * 40)); return { from: 'a' }; };
