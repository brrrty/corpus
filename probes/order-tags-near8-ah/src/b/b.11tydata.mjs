const at = (process.env.PLAN ?? '').indexOf('b');
if (at >= 0) await new Promise((r) => setTimeout(r, 150 * at + 100));
export default { post: true };
