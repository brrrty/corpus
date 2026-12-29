const n = (data) => (data.collections?.copies ?? []).length;
export default { total: n, obj: (data) => ({ n: n(data) }), cond: (data) => (data.title === "Two" ? n(data) : "none"), tpl: "{{ collections.copies.length }}!" };
