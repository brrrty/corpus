module.exports = (c) => { c.on("eleventy.before", () => { c.setWatchThrottleWaitTime(10); }); };
