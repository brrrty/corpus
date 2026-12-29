const pick = (data) => data.summary || data.subtitle || data.description;
module.exports = {
  description: (data) => data.description || data.summary || "",
  card: (data) => ({ description: pick(data), url: data.page.url }),
};
