module.exports = (c) => { c.addBundle("css"); c.addBundle("js", { delayed: true }); c.addBundle("html", { bundleHtmlContentFromSelector: "template" }); };
