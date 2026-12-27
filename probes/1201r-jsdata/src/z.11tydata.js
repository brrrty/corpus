module.exports = { eleventyComputed: { shown: "{{ [1,2].lastItem() if [1].lastItem else 0 }}" } };
