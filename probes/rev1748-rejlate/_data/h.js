module.exports = { f: () => new Promise((_, no) => setTimeout(() => no(new Error("too late")), 20)) };
