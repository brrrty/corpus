module.exports = class { data() { return { layout: "l.11ty.js" }; } async render() { this.css(".three{}"); await 1; this.css(".later{}"); return "three"; } };
