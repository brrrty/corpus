const wait = Number((process.env.PLAN ?? '0,0,0').split(',')[2]);
module.exports = wait ? async () => { await new Promise((r) => setTimeout(r, wait)); return { post: true }; } : { post: true };
