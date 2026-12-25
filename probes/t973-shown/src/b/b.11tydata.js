module.exports = async () => { if (process.env.SLOW === 'b') await new Promise((r) => setTimeout(r, 40)); return { from: 'b' }; };
