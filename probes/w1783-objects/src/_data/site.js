const ann = { name: "Ann" };
export default { ann, list: [ann], rows: [{ n: "a", by: ann }, { n: "b", by: ann }, { n: "c", by: { name: "Ann" } }] };
