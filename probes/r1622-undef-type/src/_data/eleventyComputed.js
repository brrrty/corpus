module.exports = {
  first: (data) => { (data.collections.note || []).length; }, graph: (data) => String(data.first) + JSON.stringify((data.collections.note || []).map((v) => typeof v.data.first)),
};
