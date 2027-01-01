module.exports = ({ title, ...rest }) => `x${rest.page.url}${typeof rest.store}${rest.store ? 1 : 0}${Array.isArray(rest.store)}${rest.seen}`;
