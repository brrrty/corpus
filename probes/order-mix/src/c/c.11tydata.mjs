const wait = Number((process.env.PLAN ?? '0,0,0').split(',')[2]);
if (wait) await new Promise((r) => setTimeout(r, wait));
export default { from: 'x' };
