module.exports = async () => { if (process.env.SLOW === 'c') await new Promise((r) => setTimeout(r, 40)); return { from: 'c' }; };
