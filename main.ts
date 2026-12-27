const fs = require("fs");
const name = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + name, "latin1");
const result = text.replace(/[a-z]/gi, function (letter) {
  return String.fromCharCode(letter.charCodeAt() ^ 32);
});
fs.writeFileSync("/output/" + name.slice(0, -3) + ".out", result, "latin1");
