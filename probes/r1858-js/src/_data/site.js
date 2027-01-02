const ann = { name: "Ann" }; const day = new Date(Date.UTC(2024, 0, 1));
export default { rows: [{ n: "a", by: ann, on: day, t: ["x"] }, { n: "b", by: ann, on: new Date(+day) }, { n: "c", by: { name: "Ann" }, on: null, u: undefined }, { n: "d" }] };
