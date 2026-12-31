export default async function (c) {
c.on("eleventy.before", async ({ directories }) => { await null; c.addDateParsing(() => new Date(0)); });
}
