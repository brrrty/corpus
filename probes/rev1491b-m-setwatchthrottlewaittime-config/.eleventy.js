module.exports = (c) => { c.on("eleventy.config", () => { c.setWatchThrottleWaitTime(10); }); };
