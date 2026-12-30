module.exports=(c)=>{c.addFilter("f", (d) => { const y = d.getUTCFullYear(); d.setTime(0); return y; });c.addFilter("y", (d) => d.getUTCFullYear());return { dir: { input: "src" } };};
