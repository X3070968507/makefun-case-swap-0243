const fs = require("fs");
const name = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + name, "latin1");
const result = text.replace(/[a-zA-Z]/g, function (letter) {
  return String.fromCharCode(letter.charCodeAt(0) ^ 32);
});
const outputName = name.replace(".in", ".out");
fs.writeFileSync("/output/" + outputName, result, "latin1");
