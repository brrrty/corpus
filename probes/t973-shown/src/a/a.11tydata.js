module.exports = async () => { if (process.env.SLOW === 'a') await new Promise((r) => setTimeout(r, 40)); return { from: 'a' }; };
