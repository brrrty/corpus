const wait = Number((process.env.PLAN ?? '0,0,0').split(',')[1]);
if (wait) await new Promise((r) => setTimeout(r, wait));
export default async () => ({ from: 'x' });
