module.exports = (data) => { const y = data.bad.d.getUTCFullYear(); data.bad.d.setTime(0); return `${y} ${data.bad.d.getUTCFullYear()}`; };
